import { app } from "./app";
import { env } from "./config/env";
import { pool } from "./config/database";
import { redis } from "./config/redis";

async function start() {
  await pool.query("SELECT 1");
  await redis.connect();

  app.listen(env.port, () => {
    console.log(`Auth API listening on http://localhost:${env.port}`);
  });
}

start().catch((error: unknown) => {
  console.error("Failed to start auth API:", error);
  process.exitCode = 1;
});
