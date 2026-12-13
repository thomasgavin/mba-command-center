-- The board's tables. This is the ONLY copy of the schema: the Worker does not
-- create tables, so a deploy that forgot to apply this fails loudly on /board
-- rather than quietly serving an empty board. `wrangler d1 migrations apply`
-- in .github/workflows/relay.yml is what runs it.
--
-- Why a table per kind rather than one JSON blob: the blob was already there
-- (the Durable Object's "snap" key) and it had two limits that bit. A Durable
-- Object stores 128 KiB under one key, which is the real ceiling the payload
-- cap was measured against; and nothing could read a single task without
-- reading the whole board, so a chat session wanting one row had to be handed
-- all of them.
--
-- Columns, not JSON, for every field the board merges per item: `fold()` lays
-- a sparse patch over the row it already holds, and that read-modify-write is
-- the one operation this schema exists to make cheap and correct. `extra`
-- carries anything a future build adds before this file learns about it, so a
-- new field travels and survives a round trip instead of being dropped.

CREATE TABLE IF NOT EXISTS items (
  id         TEXT PRIMARY KEY,
  title      TEXT,
  track      TEXT,
  status     TEXT,
  priority   TEXT,
  due        TEXT,
  effort     TEXT,
  deps       TEXT,              -- JSON array of item ids
  brief      TEXT,
  url        TEXT,
  amount     REAL,
  is_news    INTEGER DEFAULT 0,
  is_dec     INTEGER DEFAULT 0,
  news_state TEXT,
  deleted    INTEGER DEFAULT 0,
  snoozes    INTEGER DEFAULT 0,
  orig_due   TEXT,
  manual     INTEGER DEFAULT 0,
  -- the day a task was actually closed. Not in the first sketch of this
  -- schema, and it has to be a column like the rest: the Timeline draws a dot
  -- from it and Recently completed orders by it, so a board that lost it on
  -- the way through D1 would start inventing dates it does not have.
  done_at    TEXT,
  extra      TEXT,              -- JSON; fields this schema does not name yet
  updated_at TEXT,              -- the item's own clock: `at`, newest wins
  updated_by TEXT               -- "you" or "claude"
);

-- A note is immutable except for being answered, so the whole note rides in
-- `body` and only the three things the relay queries on are columns.
CREATE TABLE IF NOT EXISTS notes (
  id         TEXT PRIMARY KEY,
  created_at TEXT,
  author     TEXT,              -- "claude" or "you"
  task_id    TEXT,
  body       TEXT,              -- JSON: the note as the board wrote it
  answered   INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS notes_created ON notes(created_at);

-- The mind map and the newsletters. Both are whole objects with their own
-- clock and no fields the relay ever reads individually, so neither earns
-- columns. The map never expires; the briefs are kept by count on the board.
CREATE TABLE IF NOT EXISTS kb (
  id         TEXT PRIMARY KEY,
  body       TEXT,
  updated_at TEXT
);
CREATE TABLE IF NOT EXISTS news (
  id         TEXT PRIMARY KEY,
  body       TEXT,
  updated_at TEXT
);

-- The audit log, as rows rather than as a growing array in Durable Object
-- storage. `history/YYYY-MM-DD.md` is still written from it by the daily
-- alarm and is still what he reads; this is where the lines wait.
-- `old`, `new` and `by` would all need quoting in SQL -- `new` is reserved
-- inside a trigger -- so they carry a suffix here and nowhere else.
CREATE TABLE IF NOT EXISTS history (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  at       TEXT,
  item_id  TEXT,
  title    TEXT,
  field    TEXT,
  old_val  TEXT,
  new_val  TEXT,
  by_who   TEXT
);
CREATE INDEX IF NOT EXISTS history_at ON history(at);
