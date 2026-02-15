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
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const swagger_1 = __importDefault(require("@fastify/swagger"));
const swagger_ui_1 = __importDefault(require("@fastify/swagger-ui"));
const dotenv_1 = __importDefault(require("dotenv"));
const routes_1 = __importDefault(require("./api/routes"));
dotenv_1.default.config();
const server = (0, fastify_1.default)({
    logger: true,
});
const start = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Plugins
        yield server.register(cors_1.default);
        yield server.register(swagger_1.default, {
            openapi: {
                info: {
                    title: 'Smart Airport Ride Pooling API',
                    description: 'Backend system for shared airport cabs',
                    version: '1.0.0',
                },
                servers: [{ url: 'http://localhost:3000' }],
            },
        });
        yield server.register(swagger_ui_1.default, {
            routePrefix: '/docs',
        });
        // Routes
        yield server.register(routes_1.default);
        // Health Check
        server.get('/health', (request, reply) => __awaiter(void 0, void 0, void 0, function* () {
            return { status: 'ok', timestamp: new Date() };
        }));
        // Validating Environment
        const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
        yield server.listen({ port: PORT, host: '0.0.0.0' });
        console.log(`Server listening on http://localhost:${PORT}`);
        console.log(`Docs available at http://localhost:${PORT}/docs`);
    }
    catch (err) {
        server.log.error(err);
        process.exit(1);
    }
});
start();
