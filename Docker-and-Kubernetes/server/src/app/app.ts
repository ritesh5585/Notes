import express from "express";
import morgan from "morgan";
import sendRes from "../utils/res.utils.js";

const app = express();

app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (req, res) => {
  sendRes(res, 200, "Ok");
});

export default app;
