"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = routes;
const booking_controller_1 = require("./controllers/booking.controller");
const cab_controller_1 = require("./controllers/cab.controller");
const user_controller_1 = require("./controllers/user.controller");
function routes(fastify) {
    return __awaiter(this, void 0, void 0, function* () {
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
        }, user_controller_1.createUser);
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
        }, cab_controller_1.registerCab);
        fastify.get('/api/cabs', cab_controller_1.getAllCabs);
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
        }, booking_controller_1.createBooking);
    });
}
