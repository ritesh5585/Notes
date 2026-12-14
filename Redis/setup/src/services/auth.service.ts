import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { pool } from "../config/database";
import { redis } from "../config/redis";
import type { User } from "../types/auth";

export class EmailAlreadyRegisteredError extends Error {}

function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

async function createSession(user: User) {
  const accessToken = jwt.sign({ sub: String(user.id) }, env.jwtAccessSecret, {
    expiresIn: env.accessTokenTtlSeconds,
  });
  const refreshToken = randomBytes(32).toString("base64url");

  await redis.set(`refresh:${hashRefreshToken(refreshToken)}`, String(user.id), {
    EX: env.refreshTokenTtlSeconds,
  });

  return { accessToken, refreshToken };
}

export async function register(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const result = await pool.query<User>(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email",
      [normalizedEmail, passwordHash],
    );
    const user = result.rows[0];
    return { user, ...(await createSession(user)) };
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new EmailAlreadyRegisteredError();
    }
    throw error;
  }
}

export async function login(email: string, password: string) {
  const result = await pool.query<User & { password_hash: string }>(
    "SELECT id, email, password_hash FROM users WHERE email = $1",
    [email.trim().toLowerCase()],
  );
  const row = result.rows[0];

  if (!row || !(await bcrypt.compare(password, row.password_hash))) {
    return null;
  }

  const user = { id: row.id, email: row.email };
  return { user, ...(await createSession(user)) };
}

export async function refresh(refreshToken: string) {
  const userId = await redis.getDel(`refresh:${hashRefreshToken(refreshToken)}`);
  if (!userId) {
    return null;
  }

  const result = await pool.query<User>(
    "SELECT id, email FROM users WHERE id = $1",
    [userId],
  );
  const user = result.rows[0];
  if (!user) {
    return null;
  }

  return { user, ...(await createSession(user)) };
}

export async function logout(refreshToken: string): Promise<void> {
  await redis.del(`refresh:${hashRefreshToken(refreshToken)}`);
}

export async function findUser(userId: number): Promise<User | undefined> {
  const result = await pool.query<User>(
    "SELECT id, email FROM users WHERE id = $1",
    [userId],
  );
  return result.rows[0];
}
