import { createServer } from "./server.js";

const app = await createServer();

try {
  await app.listen({
    host: "0.0.0.0",
    port: Number(process.env.port ?? 3101)
  });

  console.log("Story Service listening on port 3001");
} catch (error) {
  app.log.error(error);
  process.exit(1);
}

const shutdown = async () => {
  await app.close();
  process.exit(0);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
