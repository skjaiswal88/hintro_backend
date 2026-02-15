import { FastifyRequest, FastifyReply } from 'fastify';
import prisma from '../../db';
import { findBestMatch, RideWithDetails } from '../../services/matching';
import { calculatePrice } from '../../services/pricing';
import { calculateDistance } from '../../utils/geo';
import { Coordinates } from '../../utils/geo';

interface CreateBookingBody {
    userId: string;
    sourceLat: number;
    sourceLng: number;
    destLat: number;
    destLng: number;
}

export const createBooking = async (request: FastifyRequest<{ Body: CreateBookingBody }>, reply: FastifyReply) => {
    const { userId, sourceLat, sourceLng, destLat, destLng } = request.body;

    try {
        // 1. Calculate base price estimation
        const distanceKm = calculateDistance({ lat: sourceLat, lng: sourceLng }, { lat: destLat, lng: destLng });
        const estDuration = distanceKm * 2; // Rough estimate 30km/h -> 2 mins per km
        const estimatedPrice = calculatePrice(distanceKm, estDuration, 0.5); // Default demand

        // 2. Find Match
        // Fetch active rides with capacity
        // We strictly need "PLANNED" or "IN_PROGRESS" rides.
        const activeRides = await prisma.ride.findMany({
            where: {
                status: { in: ['PLANNED', 'IN_PROGRESS'] },
            },
            include: {
                cab: true,
                bookings: true,
            },
        });

        const rideRequest = {
            id: "temp", // not needed for matching logic match
            source: { lat: sourceLat, lng: sourceLng },
            destination: { lat: destLat, lng: destLng },
            seats: 1, // Assumption
        };

        const bestRideId = findBestMatch(rideRequest, activeRides as RideWithDetails[]);

        const result = await prisma.$transaction(async (tx) => {
            let rideId = bestRideId;
            let cabId = null;

            if (rideId) {
                // Assign to existing ride
                const ride = activeRides.find(r => r.id === rideId);
                if (ride) cabId = ride.cabId;

                // Update route? 
                // For simplicity, we just append destination to route string if not present.
                // In real app, we re-optimize route.
            } else {
                // Create new ride if cab available
                // Find nearest IDLE cab
                const nearestCab = await tx.cab.findFirst({
                    where: { status: 'IDLE' },
                });

                if (nearestCab) {
                    const newRide = await tx.ride.create({
                        data: {
                            cabId: nearestCab.id,
                            status: 'PLANNED',
                            route: JSON.stringify([{ lat: destLat, lng: destLng }]),
                        }
                    });
                    rideId = newRide.id;
                    cabId = nearestCab.id;

                    // Update Cab status
                    await tx.cab.update({
                        where: { id: nearestCab.id },
                        data: { status: 'EN_ROUTE' }
                    });
                }
            }

            // Create Booking
            const booking = await tx.booking.create({
                data: {
                    userId,
                    sourceLat,
                    sourceLng,
                    destLat,
                    destLng,
                    cost: estimatedPrice,
                    status: rideId ? 'ASSIGNED' : 'PENDING',
                    rideId: rideId,
                    cabId: cabId
                }
            });

            return { booking, rideId };
        });

        if (result.rideId) {
            return reply.status(201).send({ message: 'Booking confirmed', booking: result.booking });
        } else {
            return reply.status(202).send({ message: 'Booking received, waiting for cab', booking: result.booking });
        }

    } catch (err) {
        request.log.error(err);
        return reply.status(500).send({ error: 'Internal Server Error' });
    }
};
