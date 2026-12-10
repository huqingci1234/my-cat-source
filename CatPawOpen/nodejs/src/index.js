import fastify from 'fastify';
import router from './router.js';

let server;

export async function start(config = {}) {
  const factory = typeof catServerFactory === 'function' ? catServerFactory : undefined;
  server = fastify({
    ...(factory ? { serverFactory: factory } : {}),
    forceCloseConnections: true,
    logger: false,
    maxParamLength: 10240
  });
  server.config = config && typeof config === 'object' ? config : {};
  server.stop = false;
  await server.register(router);
  await server.listen({ port: Number(process.env.DEV_HTTP_PORT || 0), host: '127.0.0.1' });
}

export async function stop() {
  if (server) {
    server.stop = true;
    await server.close();
    server = null;
  }
}
