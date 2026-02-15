export interface Coordinates {
    lat: number;
    lng: number;
}
export declare const EARTH_RADIUS_KM = 6371;
/**
 * Calculates the distance between two points using the Haversine formula.
 * @param start Start coordinates
 * @param end End coordinates
 * @returns Distance in kilometers
 */
export declare function calculateDistance(start: Coordinates, end: Coordinates): number;
/**
 * Calculates the detour distance required to visit a stop between start and end.
 * @param start Start coordinates
 * @param end End coordinates
 * @param stop Stop coordinates
 * @returns Additional distance in kilometers
 */
export declare function calculateDetour(start: Coordinates, end: Coordinates, stop: Coordinates): number;
//# sourceMappingURL=geo.d.ts.map