import express, { type NextFunction, type Request, type Response } from "express";
import { authRoutes } from "./routes/auth.routes";

export const app = express();

app.use(express.json());
app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});
app.use("/api/auth", authRoutes);

app.use(
  (error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    console.error("Request failed:", error);
    response.status(500).json({ error: "Internal server error" });
  },
);
