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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCabs = exports.registerCab = void 0;
const db_1 = __importDefault(require("../../db"));
const registerCab = (request, reply) => __awaiter(void 0, void 0, void 0, function* () {
    const { driverName, capacity, currentLat, currentLng } = request.body;
    try {
        const cab = yield db_1.default.cab.create({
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
});
exports.registerCab = registerCab;
const getAllCabs = (request, reply) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const cabs = yield db_1.default.cab.findMany();
        return reply.send(cabs);
    }
    catch (err) {
        return reply.status(500).send({ error: 'Failed to fetch cabs' });
    }
});
exports.getAllCabs = getAllCabs;
