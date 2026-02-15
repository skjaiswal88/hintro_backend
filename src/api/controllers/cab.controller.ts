import { FastifyRequest, FastifyReply } from 'fastify';
import prisma from '../../db';

interface CreateCabBody {
    driverName: string;
    capacity?: number;
    currentLat: number;
    currentLng: number;
}

export const registerCab = async (request: FastifyRequest<{ Body: CreateCabBody }>, reply: FastifyReply) => {
    const { driverName, capacity, currentLat, currentLng } = request.body;
    try {
        const cab = await prisma.cab.create({
            data: {
                driverName,
                capacity: capacity || 4,
                currentLat,
                currentLng,
                status: 'IDLE'
            }
        });
        return reply.status(201).send(cab);
    } catch (err) {
        request.log.error(err);
        return reply.status(500).send({ error: 'Failed to register cab' });
    }
};

export const getAllCabs = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const cabs = await prisma.cab.findMany();
        return reply.send(cabs);
    } catch (err) {
        return reply.status(500).send({ error: 'Failed to fetch cabs' });
    }
}
