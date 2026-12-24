interface Env {
  MONGO_URI: string;
  REDIS_URI: string;
}

function requireEnv(key: string): string | never {
  if (process.env[key]) {
    return process.env[key];
  }

  throw new Error(`Environment variable is required ${key}`);
}

let ENV: Readonly<Env> = {
  MONGO_URI: requireEnv("MONGO_URI"),
  REDIS_URI: requireEnv("REDIS_URI"),
};

export default ENV;
