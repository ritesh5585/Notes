import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} must be set`);
  }
  return value;
}

function positiveInteger(name: string, defaultValue: number): number {
  const value = Number(process.env[name] ?? defaultValue);
  if (!Number.isInteger(value) || value < 1) {
    throw new Error(`${name} must be a positive integer`);
  }
  return value;
}

const port = positiveInteger("PORT", 3000);
if (port > 65535) {
  throw new Error("PORT must be a valid port number");
}

export const env = {
  port,
  databaseUrl: required("DATABASE_URL"),
  redisUrl: required("REDIS_URL"),
  jwtAccessSecret: required("JWT_ACCESS_SECRET"),
  accessTokenTtlSeconds: positiveInteger("ACCESS_TOKEN_TTL_SECONDS", 900),
  refreshTokenTtlSeconds: positiveInteger("REFRESH_TOKEN_TTL_SECONDS", 604800),
};
