const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const LOCAL_STORE_PATH = path.join(__dirname, "data", "messages.json");

let pool = null;
let storageMode = "local-json";

async function initStorage() {
  if (process.env.DATABASE_URL) {
    try {
      const useSsl =
        process.env.PGSSL === "true" ||
        process.env.DATABASE_URL.includes("render.com") ||
        process.env.DATABASE_URL.includes("neon.tech") ||
        process.env.DATABASE_URL.includes("supabase");

      pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: useSsl ? { rejectUnauthorized: false } : false,
      });

      const schemaSql = fs.readFileSync(
        path.join(__dirname, "schema.sql"),
        "utf8",
      );
      await pool.query(schemaSql);
      storageMode = "postgres";
      console.log("[db] Connected to PostgreSQL and verified schema.");
      return;
    } catch (err) {
      console.error(
        "[db] PostgreSQL connection failed, falling back to local JSON:",
        err.message,
      );
      pool = null;
    }
  }

  fs.mkdirSync(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  if (!fs.existsSync(LOCAL_STORE_PATH)) {
    fs.writeFileSync(LOCAL_STORE_PATH, "[]", "utf8");
  }
  storageMode = "local-json";
  console.log("[db] Using local JSON storage at backend/data/messages.json");
}

function getStorageMode() {
  return storageMode;
}

async function saveMessage({ nome, email, mensagem, ipAddress }) {
  if (storageMode === "postgres" && pool) {
    const result = await pool.query(
      `INSERT INTO contact_messages (nome, email, mensagem, ip_address)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nome, email, mensagem, created_at`,
      [nome, email, mensagem, ipAddress],
    );
    return result.rows[0];
  }

  const current = JSON.parse(fs.readFileSync(LOCAL_STORE_PATH, "utf8"));
  const record = {
    id: current.length + 1,
    nome,
    email,
    mensagem,
    ip_address: ipAddress,
    created_at: new Date().toISOString(),
  };
  current.unshift(record);
  fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(current, null, 2), "utf8");
  return record;
}

async function listMessages(limit = 50) {
  if (storageMode === "postgres" && pool) {
    const result = await pool.query(
      `SELECT id, nome, email, mensagem, created_at
       FROM contact_messages
       ORDER BY created_at DESC
       LIMIT $1`,
      [limit],
    );
    return result.rows;
  }

  const current = JSON.parse(fs.readFileSync(LOCAL_STORE_PATH, "utf8"));
  return current.slice(0, limit);
}

module.exports = {
  initStorage,
  getStorageMode,
  saveMessage,
  listMessages,
};
