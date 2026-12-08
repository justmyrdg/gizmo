CREATE TABLE users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email text NOT NULL UNIQUE CHECK (email = lower(email)),
  password_hash text NOT NULL,
  participated boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE sessions (
  token_hash text PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX sessions_expiry ON sessions (expires_at);

CREATE TABLE solves (
  id uuid PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category text NOT NULL CHECK (category IN ('2x2', '3x3', '4x4')),
  centiseconds integer CHECK (centiseconds >= 0),
  scramble text NOT NULL CHECK (length(scramble) BETWEEN 1 AND 2048),
  recorded_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX solves_history ON solves (user_id, category, recorded_at DESC, id DESC);

CREATE TABLE schema_migrations (name text PRIMARY KEY);
INSERT INTO schema_migrations (name) VALUES ('001_initial.sql');
