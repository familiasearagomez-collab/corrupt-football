CREATE TABLE IF NOT EXISTS rooms (
 code TEXT PRIMARY KEY,
 state_json TEXT NOT NULL,
 host_token TEXT NOT NULL,
 created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS players (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 room_code TEXT NOT NULL,
 token TEXT NOT NULL UNIQUE,
 name TEXT NOT NULL,
 joined_at TEXT NOT NULL,
 FOREIGN KEY(room_code) REFERENCES rooms(code)
);
CREATE INDEX IF NOT EXISTS idx_players_room ON players(room_code);