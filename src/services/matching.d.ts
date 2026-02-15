import { Coordinates } from '../utils/geo';
import { Cab, Ride, Booking } from '@prisma/client';
export interface RideRequest {
    id: string;
    source: Coordinates;
    destination: Coordinates;
    seats: number;
}
export type RideWithDetails = Ride & {
    cab: Cab;
    bookings: Booking[];
};
/**
 * Finds the best existing ride to merge this request into.
 * Returns the Ride ID if found, or null if a new ride is needed.
 */
export declare function findBestMatch(request: RideRequest, activeRides: RideWithDetails[]): string | null;
//# sourceMappingURL=matching.d.ts.map