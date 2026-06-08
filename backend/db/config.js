import 'dotenv/config';
import mysql from "mysql2/promise";

// Mock connection or real connection if env vars provided
// For this demonstration, we'll just export a pool that would work with the schema
export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  port: 3307,
  password: process.env.DB_PASSWORD || "kebi3283##",
  database: process.env.DB_NAME || "evangadi_forum",
});

const ensureParams = (params) => {
  if (params === undefined || params === null) {
    throw new Error("SQL parameters are required");
  }

  const isArray = Array.isArray(params);
  const isObject = !isArray && typeof params === "object";
  if (!isArray && !isObject) {
    throw new Error("SQL parameters must be an array or object");
  }
};

export const safeExecute = async (sql, params) => {
  if (typeof sql !== "string" || sql.trim().length === 0) {
    throw new Error("SQL query must be a non-empty string");
  }

  ensureParams(params);
  const [result] = await db.execute(sql, params);
  return result;
};
