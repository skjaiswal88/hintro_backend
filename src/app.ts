import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import dotenv from 'dotenv';
import routes from './api/routes';

dotenv.config();

const server: FastifyInstance = Fastify({
    logger: true,
});

const start = async () => {
    try {
        // Plugins
        await server.register(cors);

        await server.register(swagger, {
            openapi: {
                info: {
                    title: 'Smart Airport Ride Pooling API',
                    description: 'Backend system for shared airport cabs',
                    version: '1.0.0',
                },
                servers: [{ url: 'http://localhost:3000' }],
            },
        });

        await server.register(swaggerUi, {
            routePrefix: '/docs',
        });

        // Routes
        await server.register(routes);

        // Health Check
        server.get('/health', async (request, reply) => {
            return { status: 'ok', timestamp: new Date() };
        });

        // Validating Environment
        const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

        await server.listen({ port: PORT, host: '0.0.0.0' });
        console.log(`Server listening on http://localhost:${PORT}`);
        console.log(`Docs available at http://localhost:${PORT}/docs`);

    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();
