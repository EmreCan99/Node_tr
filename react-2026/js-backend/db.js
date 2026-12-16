import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS puzzles (
      id SERIAL PRIMARY KEY,
      word TEXT NOT NULL,
      question TEXT NOT NULL
    );
  `);
}

export default pool;

