import app from "./app/app.js";
import connectToDb from "./config/db.js";
import logger from "./logger/logger.js";
import "./config/redis.js";

const port = 3000;

await connectToDb();

app.listen(port, () => {
  logger.info({ port }, "Server is running");
});
