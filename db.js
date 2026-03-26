import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

// --- Make sure db.sqlite is always inside backend folder ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create/open SQLite file: backend/db.sqlite
const db = new Database(path.join(__dirname, "db.sqlite"));

// Improve performance & safety
db.pragma("journal_mode = WAL");

// 1) Create tables if they do not exist
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  date TEXT NOT NULL,
  time TEXT,
  location TEXT,
  category_id INTEGER,
  capacity INTEGER DEFAULT 50,
  created_by INTEGER,
  created_at TEXT,
  image_url TEXT,
  FOREIGN KEY(category_id) REFERENCES categories(id),
  FOREIGN KEY(created_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  event_id INTEGER NOT NULL,
  time TEXT,
  UNIQUE(user_id, event_id),
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(event_id) REFERENCES events(id)
);
`);

// --- Migration: for old databases that don't have image_url column ---
try {
  const cols = db.prepare("PRAGMA table_info(events)").all().map((c) => c.name);
  if (!cols.includes("image_url")) {
    db.prepare("ALTER TABLE events ADD COLUMN image_url TEXT").run();
  }
} catch (e) {
  // If table doesn't exist yet, ignore (it will be created above)
}

// 2) Insert demo data (only if empty)
const userCount = db.prepare("SELECT COUNT(*) AS c FROM users").get().c;
if (userCount === 0) {
  db.prepare("INSERT INTO users (username,password,role) VALUES (?,?,?)").run(
    "student1",
    "123456",
    "student"
  );
  db.prepare("INSERT INTO users (username,password,role) VALUES (?,?,?)").run(
    "organizer1",
    "123456",
    "organizer"
  );
}

const catCount = db.prepare("SELECT COUNT(*) AS c FROM categories").get().c;
if (catCount === 0) {
  ["Academic", "Sports", "Arts"].forEach((name) => {
    db.prepare("INSERT INTO categories (name) VALUES (?)").run(name);
  });
}

export default db;
