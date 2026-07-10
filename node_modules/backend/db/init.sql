-- Initial schema for appdb
-- Applied automatically by docker-compose (mounted into /docker-entrypoint-initdb.d)
-- or run manually with: psql -U postgres -d appdb -f db/init.sql

CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
