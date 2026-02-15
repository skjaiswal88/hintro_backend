"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCabs = exports.registerCab = void 0;
const fastify_1 = require("fastify");
const db_1 = __importDefault(require("../../db"));
const registerCab = async (request, reply) => {
    const { driverName, capacity, currentLat, currentLng } = request.body;
    try {
        const cab = await db_1.default.cab.create({
            data: {
                driverName,
                capacity: capacity || 4,
                currentLat,
                currentLng,
                status: 'IDLE'
            }
        });
        return reply.status(201).send(cab);
    }
    catch (err) {
        request.log.error(err);
        return reply.status(500).send({ error: 'Failed to register cab' });
    }
};
exports.registerCab = registerCab;
const getAllCabs = async (request, reply) => {
    try {
        const cabs = await db_1.default.cab.findMany();
        return reply.send(cabs);
    }
    catch (err) {
        return reply.status(500).send({ error: 'Failed to fetch cabs' });
    }
};
exports.getAllCabs = getAllCabs;
//# sourceMappingURL=cab.controller.js.map