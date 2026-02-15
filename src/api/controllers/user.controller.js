"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const fastify_1 = require("fastify");
const db_1 = __importDefault(require("../../db"));
const createUser = async (request, reply) => {
    const { name, email } = request.body;
    try {
        const user = await db_1.default.user.create({
            data: { name, email }
        });
        return reply.status(201).send(user);
    }
    catch (err) {
        return reply.status(500).send({ error: 'Failed to create user' });
    }
};
exports.createUser = createUser;
//# sourceMappingURL=user.controller.js.map