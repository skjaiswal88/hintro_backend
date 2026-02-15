import { FastifyRequest, FastifyReply } from 'fastify';
interface CreateCabBody {
    driverName: string;
    capacity?: number;
    currentLat: number;
    currentLng: number;
}
export declare const registerCab: (request: FastifyRequest<{
    Body: CreateCabBody;
}>, reply: FastifyReply) => Promise<never>;
export declare const getAllCabs: (request: FastifyRequest, reply: FastifyReply) => Promise<never>;
export {};
//# sourceMappingURL=cab.controller.d.ts.map