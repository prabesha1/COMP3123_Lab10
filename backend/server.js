require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// Fake user (for lab demo)
const USER = { id: 1, username: "prabesh", password: "1234" };

// ===== LOGIN ROUTE (creates JWT) =====
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== USER.username || password !== USER.password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // sign JWT with payload
  const token = jwt.sign(
    { id: USER.id, username: USER.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token, user: { id: USER.id, username: USER.username } });
});

// ===== JWT MIDDLEWARE (protect routes) =====
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization; // "Bearer <token>"

  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user to request
    next();
  } catch (err) {
    return res.status(403).json({ message: "Token invalid/expired" });
  }
}

// Fake notes DB
let notes = [
  { id: 1, text: "Redux + JWT lab demo note" }
];

// ===== PROTECTED ROUTES =====
app.get("/notes", verifyToken, (req, res) => {
  res.json(notes);
});

app.post("/notes", verifyToken, (req, res) => {
  const { text } = req.body;
  const newNote = { id: Date.now(), text };
  notes.push(newNote);
  res.status(201).json(newNote);
});

app.listen(process.env.PORT, () =>
  console.log(`Backend running on http://localhost:${process.env.PORT}`)
);
