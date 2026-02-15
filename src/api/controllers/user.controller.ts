import { FastifyRequest, FastifyReply } from 'fastify';
import prisma from '../../db';

export const createUser = async (request: FastifyRequest<{ Body: { name: string; email: string } }>, reply: FastifyReply) => {
    const { name, email } = request.body;
    try {
        const user = await prisma.user.create({
            data: { name, email }
        });
        return reply.status(201).send(user);
    } catch (err) {
        return reply.status(500).send({ error: 'Failed to create user' });
    }
};
