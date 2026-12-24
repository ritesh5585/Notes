import { Redis } from "ioredis";
import ENV from "./env.js";
import logger from "../logger/logger.js";

const redis = new Redis(ENV.REDIS_URI);

redis.once("connect", () => {
  logger.info("Connected to Redis");
});

redis.on("connecting", () => {
  logger.info("Connecting to Redis");
});

redis.on("error", () => {
  logger.info("error in connecting redis");
});
