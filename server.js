import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import db from "./db.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

/* -------------------- AUTH -------------------- */

// Login
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;

  const user = db
    .prepare("SELECT id, username, role FROM users WHERE username=? AND password=?")
    .get(username, password);

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  res.json(user);
});

// Register
app.post("/api/auth/register", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "username and password are required" });
  }

  const r = role === "organizer" ? "organizer" : "student";

  try {
    const info = db
      .prepare("INSERT INTO users (username,password,role) VALUES (?,?,?)")
      .run(username, password, r);

    res.json({ id: info.lastInsertRowid, username, role: r });
  } catch {
    res.status(400).json({ message: "Username already exists" });
  }
});

/* -------------------- CATEGORIES -------------------- */

app.get("/api/categories", (req, res) => {
  const cats = db.prepare("SELECT * FROM categories ORDER BY id ASC").all();
  res.json(cats);
});

/* -------------------- EVENTS -------------------- */

// List events + search + filter
app.get("/api/events", (req, res) => {
  const q = (req.query.q || "").trim();
  const categoryId = req.query.categoryId || "";

  let sql = `
    SELECT e.*, c.name AS categoryName
    FROM events e
    LEFT JOIN categories c ON e.category_id = c.id
    WHERE 1=1
  `;
  const params = {};

  if (q) {
    sql += " AND (e.title LIKE @q OR e.description LIKE @q OR e.location LIKE @q)";
    params.q = `%${q}%`;
  }

  if (categoryId) {
    sql += " AND e.category_id = @cid";
    params.cid = Number(categoryId);
  }

  sql += " ORDER BY e.date ASC";

  const events = db.prepare(sql).all(params);

  // Add registeredCount to each event
  const countStmt = db.prepare("SELECT COUNT(*) AS c FROM registrations WHERE event_id=?");
  events.forEach((ev) => {
    ev.registeredCount = countStmt.get(ev.id).c;
  });

  res.json(events);
});

// Event detail
app.get("/api/events/:id", (req, res) => {
  const id = Number(req.params.id);

  const ev = db
    .prepare(`
      SELECT e.*, c.name AS categoryName
      FROM events e
      LEFT JOIN categories c ON e.category_id = c.id
      WHERE e.id=?
    `)
    .get(id);

  if (!ev) return res.status(404).json({ message: "Event not found" });

  ev.registeredCount = db
    .prepare("SELECT COUNT(*) AS c FROM registrations WHERE event_id=?")
    .get(id).c;

  res.json(ev);
});

// Create event (UPDATED: supports image_url)
app.post("/api/events", (req, res) => {
  const {
    title,
    description,
    date,
    time,
    location,
    category_id,
    capacity,
    created_by,
    image_url,
  } = req.body;

  if (!title || !date) {
    return res.status(400).json({ message: "title and date are required" });
  }

  const info = db
    .prepare(`
      INSERT INTO events
      (title, description, date, time, location, category_id, capacity, created_by, created_at, image_url)
      VALUES (?,?,?,?,?,?,?,?,?,?)
    `)
    .run(
      title,
      description || "",
      date,
      time || "",
      location || "",
      category_id ?? null,
      Number(capacity || 50),
      created_by ?? null,
      new Date().toISOString(),
      image_url || ""
    );

  res.json({ id: info.lastInsertRowid });
});

// Update event (UPDATED: supports image_url)
app.put("/api/events/:id", (req, res) => {
  const id = Number(req.params.id);
  const {
    title,
    description,
    date,
    time,
    location,
    category_id,
    capacity,
    image_url,
  } = req.body;

  if (!title || !date) {
    return res.status(400).json({ message: "title and date are required" });
  }

  db.prepare(
    `UPDATE events
     SET title=?, description=?, date=?, time=?, location=?, category_id=?, capacity=?, image_url=?
     WHERE id=?`
  ).run(
    title,
    description || "",
    date,
    time || "",
    location || "",
    category_id ?? null,
    Number(capacity || 50),
    image_url || "",
    id
  );

  res.json({ message: "updated" });
});

// Delete event (also delete registrations)
app.delete("/api/events/:id", (req, res) => {
  const id = Number(req.params.id);

  db.prepare("DELETE FROM registrations WHERE event_id=?").run(id);
  db.prepare("DELETE FROM events WHERE id=?").run(id);

  res.json({ message: "deleted" });
});

/* -------------------- REGISTRATIONS -------------------- */

// Register
app.post("/api/registrations", (req, res) => {
  const { user_id, event_id } = req.body;

  try {
    db.prepare("INSERT INTO registrations (user_id,event_id,time) VALUES (?,?,?)").run(
      Number(user_id),
      Number(event_id),
      new Date().toISOString()
    );
    res.json({ message: "registered" });
  } catch {
    res.status(400).json({ message: "Already registered" });
  }
});

// Unregister (DELETE with JSON body)
app.delete("/api/registrations", (req, res) => {
  const { user_id, event_id } = req.body;

  db.prepare("DELETE FROM registrations WHERE user_id=? AND event_id=?").run(
    Number(user_id),
    Number(event_id)
  );

  res.json({ message: "unregistered" });
});

// My registrations (returns event rows)
app.get("/api/registrations/me/:userId", (req, res) => {
  const userId = Number(req.params.userId);

  const rows = db
    .prepare(`
      SELECT e.*
      FROM registrations r
      JOIN events e ON r.event_id = e.id
      WHERE r.user_id=?
      ORDER BY r.time DESC
    `)
    .all(userId);

  res.json(rows);
});

// Registered users list for one event
app.get("/api/events/:id/registrations", (req, res) => {
  const eventId = Number(req.params.id);

  const rows = db
    .prepare(`
      SELECT r.id AS regId, r.time AS regTime, u.id AS userId, u.username, u.role
      FROM registrations r
      JOIN users u ON r.user_id = u.id
      WHERE r.event_id = ?
      ORDER BY r.time DESC
    `)
    .all(eventId);

  res.json(rows);
});

/* -------------------- SERVE FRONTEND BUILD -------------------- */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve built React app from frontend/dist
app.use(express.static(path.join(__dirname, "../frontend/dist")));

// React Router refresh fix
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

app.listen(5000, () => console.log("Server running: http://localhost:5000"));
