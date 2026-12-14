import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const authenticate: RequestHandler = (request, response, next) => {
  const [scheme, token] = request.header("authorization")?.split(" ") ?? [];

  if (scheme !== "Bearer" || !token) {
    response.status(401).json({ error: "Bearer access token required" });
    return;
  }

  try {
    const payload = jwt.verify(token, env.jwtAccessSecret);
    const userId =
      typeof payload === "object" ? Number(payload.sub) : Number.NaN;

    if (!Number.isInteger(userId) || userId < 1) {
      response.status(401).json({ error: "Invalid access token" });
      return;
    }

    request.userId = userId;
    next();
  } catch {
    response.status(401).json({ error: "Invalid or expired access token" });
  }
};
