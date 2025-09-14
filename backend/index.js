const express = require("express");
const { Pool } = require("pg");

const root = express();
const app = express();
const port = process.env.NODE_BACKEND_PORT || 3000;

// Create client from env vars
const pool = new Pool({
  host: "db",
  port: process.env.POSTGRES_PORT || 5432,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

let dbStatus = { connected: false, error: null };

// Root endpoint reports status
app.get("/", async (req, res) => {
  try {
    await pool.query("SELECT 1"); // ping
    dbStatus.connected = true;
    dbStatus.error = null;
  } catch (err) {
    dbStatus.connected = false;
    dbStatus.error = err.message;
  }
  res.json(dbStatus);
});

// Run the app under the backend url
root.use(process.env.NODE_BACKEND_URL, app);

// Start server
root.listen(port, () => {
  console.log(`ℹ️  Server running on http://localhost:${port}`);
});
