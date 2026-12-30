CREATE TABLE IF NOT EXISTS visits (
  id TEXT PRIMARY KEY,
  started INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  route TEXT NOT NULL,
  ip TEXT NOT NULL,
  place TEXT,
  latitude REAL,
  longitude REAL,
  accuracy REAL,
  seconds INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS visits_by_time ON visits(started DESC, id DESC);
