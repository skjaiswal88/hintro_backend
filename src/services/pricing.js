"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PRICING_CONFIG = void 0;
exports.calculatePrice = calculatePrice;
exports.PRICING_CONFIG = {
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
function calculatePrice(distanceKm, durationMins, demandLevel = 0.5) {
    const baseCost = exports.PRICING_CONFIG.BASE_FARE +
        (distanceKm * exports.PRICING_CONFIG.PER_KM_RATE) +
        (durationMins * exports.PRICING_CONFIG.PER_MINUTE_RATE);
    // Dynamic Pricing Logic
    // If demand > 0.8 (80% fleet utilized), surge kicks in.
    let surgeMultiplier = 1.0;
    if (demandLevel > 0.8) {
        surgeMultiplier = 1.0 + (demandLevel - 0.8) * 2; // e.g. 1.0 demand -> 1.4x surge
    }
    surgeMultiplier = Math.min(surgeMultiplier, exports.PRICING_CONFIG.SURGE_MULTIPLIER_CAP);
    const finalPrice = Math.max(exports.PRICING_CONFIG.MIN_FARE, baseCost * surgeMultiplier);
    return Math.round(finalPrice * 100) / 100; // Round to 2 decimal places
}
//# sourceMappingURL=pricing.js.map