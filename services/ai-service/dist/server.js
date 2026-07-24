import Fastify from 'fastify';
import { registerGenerateRoute } from './routes/generate.js';
export async function startServer() {
    const app = Fastify({
        logger: true
    });
    registerGenerateRoute(app);
    await app.listen({
        host: "0.0.0.0",
        port: 3000
    });
}
//# sourceMappingURL=server.js.map