import type { Response } from "express";

export default function sendRes<T extends unknown>(
  res: Response,
  statuscode: number,
  message: string,
  data?: T,
): void {
  res.status(statuscode).json({
    message,
    data,
  });
}
