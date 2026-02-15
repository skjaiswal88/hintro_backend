export const PRICING_CONFIG = {
    BASE_FARE: 50,
    PER_KM_RATE: 12,
    PER_MINUTE_RATE: 2,
    MIN_FARE: 80,
    SURGE_MULTIPLIER_CAP: 3.0,
};

/**
 * Calculates the estimated price for a ride.
 * @param distanceKm Distance in kilometers
 * @param durationMins Estimated duration in minutes
 * @param demandLevel (0-1) Normalized demand factor (active_requests / total_fleet_capacity)
 * @returns Final price
 */
export function calculatePrice(distanceKm: number, durationMins: number, demandLevel: number = 0.5): number {
    const baseCost = PRICING_CONFIG.BASE_FARE +
        (distanceKm * PRICING_CONFIG.PER_KM_RATE) +
        (durationMins * PRICING_CONFIG.PER_MINUTE_RATE);

    // Dynamic Pricing Logic
    // If demand > 0.8 (80% fleet utilized), surge kicks in.
    let surgeMultiplier = 1.0;
    if (demandLevel > 0.8) {
        surgeMultiplier = 1.0 + (demandLevel - 0.8) * 2; // e.g. 1.0 demand -> 1.4x surge
    }

    surgeMultiplier = Math.min(surgeMultiplier, PRICING_CONFIG.SURGE_MULTIPLIER_CAP);

    const finalPrice = Math.max(PRICING_CONFIG.MIN_FARE, baseCost * surgeMultiplier);

    return Math.round(finalPrice * 100) / 100; // Round to 2 decimal places
}
