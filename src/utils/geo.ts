export interface Coordinates {
  lat: number;
  lng: number;
}

export const EARTH_RADIUS_KM = 6371;

/**
 * Calculates the distance between two points using the Haversine formula.
 * @param start Start coordinates
 * @param end End coordinates
 * @returns Distance in kilometers
 */
export function calculateDistance(start: Coordinates, end: Coordinates): number {
  const dLat = (end.lat - start.lat) * (Math.PI / 180);
  const dLng = (end.lng - start.lng) * (Math.PI / 180);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(start.lat * (Math.PI / 180)) *
    Math.cos(end.lat * (Math.PI / 180)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return EARTH_RADIUS_KM * c;
}

/**
 * Calculates the detour distance required to visit a stop between start and end.
 * @param start Start coordinates
 * @param end End coordinates
 * @param stop Stop coordinates
 * @returns Additional distance in kilometers
 */
export function calculateDetour(start: Coordinates, end: Coordinates, stop: Coordinates): number {
  const directDist = calculateDistance(start, end);
  const withStopDist = calculateDistance(start, stop) + calculateDistance(stop, end);
  return withStopDist - directDist;
}
