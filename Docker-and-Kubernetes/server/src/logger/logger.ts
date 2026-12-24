import pino from "pino";

const logger = pino({
  name: "server",
  level: process.env.LOG_LEVEL || "info",
  timestamp: pino.stdTimeFunctions.isoTime,
});

export default logger;
