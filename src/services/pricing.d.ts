export declare const PRICING_CONFIG: {
    BASE_FARE: number;
    PER_KM_RATE: number;
    PER_MINUTE_RATE: number;
    MIN_FARE: number;
    SURGE_MULTIPLIER_CAP: number;
};
/**
 * Calculates the estimated price for a ride.
 * @param distanceKm Distance in kilometers
 * @param durationMins Estimated duration in minutes
 * @param demandLevel (0-1) Normalized demand factor (active_requests / total_fleet_capacity)
 * @returns Final price
 */
export declare function calculatePrice(distanceKm: number, durationMins: number, demandLevel?: number): number;
//# sourceMappingURL=pricing.d.ts.map