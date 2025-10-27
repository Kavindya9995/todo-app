import { Pool } from "pg";

export const pool = new Pool({
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD || "admin",
  host: process.env.PGHOST || "mytodotaskapp-db-1" || "localhost",
  port: Number(process.env.PGPORT) || 5432,
  database: process.env.PGDATABASE || "todo_db",
});
