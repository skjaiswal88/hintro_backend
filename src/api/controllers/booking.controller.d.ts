import { FastifyRequest, FastifyReply } from 'fastify';
interface CreateBookingBody {
    userId: string;
    sourceLat: number;
    sourceLng: number;
    destLat: number;
    destLng: number;
}
export declare const createBooking: (request: FastifyRequest<{
    Body: CreateBookingBody;
}>, reply: FastifyReply) => Promise<never>;
export {};
//# sourceMappingURL=booking.controller.d.ts.map