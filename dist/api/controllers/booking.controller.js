"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBooking = void 0;
const db_1 = __importDefault(require("../../db"));
const matching_1 = require("../../services/matching");
const pricing_1 = require("../../services/pricing");
const geo_1 = require("../../utils/geo");
const createBooking = (request, reply) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId, sourceLat, sourceLng, destLat, destLng } = request.body;
    try {
        // 1. Calculate base price estimation
        const distanceKm = (0, geo_1.calculateDistance)({ lat: sourceLat, lng: sourceLng }, { lat: destLat, lng: destLng });
        const estDuration = distanceKm * 2; // Rough estimate 30km/h -> 2 mins per km
        const estimatedPrice = (0, pricing_1.calculatePrice)(distanceKm, estDuration, 0.5); // Default demand
        // 2. Find Match
        // Fetch active rides with capacity
        // We strictly need "PLANNED" or "IN_PROGRESS" rides.
        const activeRides = yield db_1.default.ride.findMany({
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
        const bestRideId = (0, matching_1.findBestMatch)(rideRequest, activeRides);
        const result = yield db_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            let rideId = bestRideId;
            let cabId = null;
            if (rideId) {
                // Assign to existing ride
                const ride = activeRides.find(r => r.id === rideId);
                if (ride)
                    cabId = ride.cabId;
                // Update route? 
                // For simplicity, we just append destination to route string if not present.
                // In real app, we re-optimize route.
            }
            else {
                // Create new ride if cab available
                // Find nearest IDLE cab
                const nearestCab = yield tx.cab.findFirst({
                    where: { status: 'IDLE' },
                });
                if (nearestCab) {
                    const newRide = yield tx.ride.create({
                        data: {
                            cabId: nearestCab.id,
                            status: 'PLANNED',
                            route: JSON.stringify([{ lat: destLat, lng: destLng }]),
                        }
                    });
                    rideId = newRide.id;
                    cabId = nearestCab.id;
                    // Update Cab status
                    yield tx.cab.update({
                        where: { id: nearestCab.id },
                        data: { status: 'EN_ROUTE' }
                    });
                }
            }
            // Create Booking
            const booking = yield tx.booking.create({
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
        }));
        if (result.rideId) {
            return reply.status(201).send({ message: 'Booking confirmed', booking: result.booking });
        }
        else {
            return reply.status(202).send({ message: 'Booking received, waiting for cab', booking: result.booking });
        }
    }
    catch (err) {
        request.log.error(err);
        return reply.status(500).send({ error: 'Internal Server Error' });
    }
});
exports.createBooking = createBooking;
