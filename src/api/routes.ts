import { FastifyInstance } from 'fastify';
import { createBooking } from './controllers/booking.controller';
import { registerCab, getAllCabs } from './controllers/cab.controller';
import { createUser } from './controllers/user.controller';

export default async function routes(fastify: FastifyInstance) {

    // User Routes
    fastify.post('/api/users', {
        schema: {
            body: {
                type: 'object',
                required: ['name', 'email'],
                properties: {
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' }
                }
            }
        }
    }, createUser);

    // Cab Routes
    fastify.post('/api/cabs', {
        schema: {
            body: {
                type: 'object',
                required: ['driverName', 'currentLat', 'currentLng'],
                properties: {
                    driverName: { type: 'string' },
                    currentLat: { type: 'number' },
                    currentLng: { type: 'number' },
                    capacity: { type: 'number' }
                }
            }
        }
    }, registerCab);

    fastify.get('/api/cabs', getAllCabs);

    // Booking Routes
    fastify.post('/api/bookings', {
        schema: {
            body: {
                type: 'object',
                required: ['userId', 'sourceLat', 'sourceLng', 'destLat', 'destLng'],
                properties: {
                    userId: { type: 'string' },
                    sourceLat: { type: 'number' },
                    sourceLng: { type: 'number' },
                    destLat: { type: 'number' },
                    destLng: { type: 'number' }
                }
            }
        }
    }, createBooking);

}
