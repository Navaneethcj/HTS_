import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not set. Copy .env.example to .env and add your Neon connection string.');
}

// Neon's serverless driver runs queries over HTTP — no connection pool to manage.
// sql is a tagged-template function: sql`SELECT * FROM items WHERE id = ${id}`
const sql = neon(process.env.DATABASE_URL);

export default sql;
