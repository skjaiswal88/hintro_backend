"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findBestMatch = findBestMatch;
const geo_1 = require("../utils/geo");
const client_1 = require("@prisma/client");
const MAX_DETOUR_KM = 5; // Max allowed detour for any passenger
/**
 * Finds the best existing ride to merge this request into.
 * Returns the Ride ID if found, or null if a new ride is needed.
 */
function findBestMatch(request, activeRides) {
    let bestRideId = null;
    let minDetour = Infinity;
    for (const ride of activeRides) {
        // 1. Check Capacity
        // We assume 1 booking = 1 seat for now as Booking model doesn't have seats count. 
        // If we need to support multi-seat bookings, we should add 'seats' to Booking model.
        // For this assignment, let's treat request.seats as the requirement, and existing bookings count as usage.
        const currentPassengers = ride.bookings.length;
        if (currentPassengers + request.seats > ride.cab.capacity) {
            continue;
        }
        // 2. Check Route Deviation
        // Route is stored as JSON string in DB. 
        // It contains the ordered list of destinations to visit.
        let routePoints = [];
        try {
            if (ride.route) {
                routePoints = JSON.parse(ride.route);
            }
        }
        catch (e) {
            routePoints = [];
        }
        // Heuristic: Current Ride Location -> (Sequence of stops) -> New Dest
        // For Airport->City, the ride is collecting people at Airport (Source) then dropping off.
        // Or if En-Route, it's at 'currentLat/Lng'.
        // Simplification: We only check if adding the *new destination* to the *end* of the route is within limits.
        // Real TSP is complex.
        const lastPoint = routePoints.length > 0
            ? routePoints[routePoints.length - 1]
            : { lat: ride.cab.currentLat, lng: ride.cab.currentLng };
        const distanceToAdd = (0, geo_1.calculateDistance)(lastPoint, request.destination);
        // We also need to check total detour for existing passengers? 
        // For this simplified logic, we just check if the *incremental* distance is low.
        if (distanceToAdd < MAX_DETOUR_KM && distanceToAdd < minDetour) {
            minDetour = distanceToAdd;
            bestRideId = ride.id;
        }
    }
    return bestRideId;
}
//# sourceMappingURL=matching.js.map