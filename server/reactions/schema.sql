-- PostgreSQL reference schema, not deployed.
CREATE TABLE gallery_works (id text PRIMARY KEY, active boolean NOT NULL DEFAULT true);
CREATE TABLE gallery_reactions (
 user_id uuid NOT NULL,
 work_id text NOT NULL REFERENCES gallery_works(id),
 kind text NOT NULL CHECK (kind IN ('like','favorite')),
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(user_id, work_id, kind)
);
CREATE INDEX gallery_reactions_count_idx ON gallery_reactions(work_id, kind);
-- Only server-verified user IDs. INSERT ... ON CONFLICT DO NOTHING.
-- DELETE by full key. Counts from rows, not incremented counters.
