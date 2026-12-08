import { Pool } from "pg";
import dotenv from "dotenv";
import { readFileSync } from "node:fs";
import {
  SecretsManagerClient,
  GetSecretValueCommand
} from "@aws-sdk/client-secrets-manager";

dotenv.config();

let pool: Pool | undefined;

export async function initializeDatabase(): Promise<Pool> {
  if (pool) return pool;

  let config = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  };

  if (process.env.DB_SECRET_ARN) {
    const client = new SecretsManagerClient({
      region: process.env.AWS_REGION || "ap-south-1"
    });

    const response = await client.send(
      new GetSecretValueCommand({
        SecretId: process.env.DB_SECRET_ARN
      })
    );

    if (!response.SecretString) {
      throw new Error("Database secret is empty");
    }

    const secret = JSON.parse(response.SecretString);

    config.user = secret.username;
    config.password = secret.password;
  }

  if (!config.host || !config.database || !config.user || !config.password) {
    throw new Error("Database configuration is incomplete");
  }

  pool = new Pool({
    ...config,
    ssl: process.env.DB_SSL === "true"
      ? {
          ca: readFileSync(process.env.DB_CA_FILE || "/app/global-bundle.pem", "utf8"),
          rejectUnauthorized: true
        }
      : undefined
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS employees (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      role VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  return pool;
}

export async function getPool(): Promise<Pool> {
  return initializeDatabase();
}
