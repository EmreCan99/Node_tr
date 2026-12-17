// server.js

import express from "express";
import cors from "cors";

import pool, { initDb } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;


// Fetch all puzzles
app.get("/api/puzzles", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, word, question FROM puzzles ORDER BY id ASC;"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching puzzles:", err);
    res.status(500).json({ error: "Database error" });
  }
});

// Get The Date
function getTodaysDate() {
  const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]

  const d = new Date()
  const year = d.getFullYear()
  const month = d.getMonth()
  const day = d.getDate()
  const fullDateString = `${day} ${aylar[month]} ${year}`

  return ({
    fullDateString: fullDateString,
    year: year,
    month: month,
    day: day
  })
}

app.get("/api/date", (req, res) => {
  res.json(getTodaysDate())
});

// Health check route (http://localhost:3001/api/check)
app.get("/api/check", (req, res) => {
  console.log("logging the server.js/");
  res.json({
    "what": "status message",
    "message": "js-backend alive"
  });
});


app.listen(PORT, () => {
  console.log("JS backend running on http://localhost:3001");
});
