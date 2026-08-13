import { createServer } from "./server.js";

const app = createServer();

const port =
  Number(process.env.PORT) || 3102;

const host =
  process.env.HOST || "127.0.0.1";

try {
  await app.listen({
    port,
    host
  });

  console.log(
    `TTS service listening on http://${host}:${port}`
  );
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
