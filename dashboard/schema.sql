-- Family tree: everyone in Mom's Atomy line.
CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  member_number TEXT,          -- Atomy member number
  parent_id INTEGER REFERENCES members(id) ON DELETE SET NULL, -- who they were placed under
  leg TEXT,                    -- 'left', 'right' or NULL, if Atomy placement uses legs
  joined_on TEXT,              -- YYYY-MM-DD
  grade TEXT,                  -- Atomy grade, e.g. Consumer, Agent, Dealer
  center TEXT,                 -- Atomy center/branch
  needs_check INTEGER NOT NULL DEFAULT 0, -- 1 if the imported position looked unclear
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS members_parent ON members(parent_id);

-- People Mom messages. A contact can also be a member of the tree.
CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  grp TEXT NOT NULL DEFAULT 'consumer',  -- 'partner' or 'consumer'
  phone TEXT,
  email TEXT,
  kakao_name TEXT,             -- name as it appears in her KakaoTalk friends
  preferred TEXT NOT NULL DEFAULT 'kakao', -- 'kakao', 'imessage' or 'email'
  lang TEXT NOT NULL DEFAULT 'ko',
  member_id INTEGER REFERENCES members(id) ON DELETE SET NULL,
  notes TEXT,
  member_number TEXT,          -- their Atomy member number, if they gave one
  source TEXT,                 -- 'qr' when they filled in the form on the /hi page
  is_new INTEGER NOT NULL DEFAULT 0, -- 1 until Mom has looked at it
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Mom's notes.
CREATE TABLE IF NOT EXISTS notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  body TEXT,
  pinned INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Small key/value settings, e.g. the current sign-up sponsor number.
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

-- Each message she composes, and who she has sent it to so far.
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  body TEXT NOT NULL,
  audience TEXT NOT NULL,      -- 'partner', 'consumer' or 'all'
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS sends (
  message_id INTEGER NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  contact_id INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  channel TEXT NOT NULL,
  sent_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (message_id, contact_id)
);
