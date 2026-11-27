require("dotenv").config();

const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");
const {
  initStorage,
  getStorageMode,
  saveMessage,
  listMessages,
} = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 3001;

const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ||
  "https://judesune.github.io,http://localhost:5500,http://127.0.0.1:5500,http://localhost:5173,http://localhost:3000,http://127.0.0.1:3000"
)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
  }),
);

app.use(express.json({ limit: "16kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
  },
});

let mailer = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    storage: getStorageMode(),
    emailEnabled: Boolean(mailer),
  });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  const nome = typeof req.body?.nome === "string" ? req.body.nome.trim() : "";
  const email =
    typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const mensagem =
    typeof req.body?.mensagem === "string" ? req.body.mensagem.trim() : "";

  if (nome.length < 2 || nome.length > 100) {
    return res
      .status(400)
      .json({ error: "Nome deve ter entre 2 e 100 caracteres." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
    return res.status(400).json({ error: "Informe um e-mail válido." });
  }

  if (mensagem.length < 5 || mensagem.length > 2000) {
    return res
      .status(400)
      .json({ error: "A mensagem deve ter entre 5 e 2000 caracteres." });
  }

  try {
    const saved = await saveMessage({
      nome,
      email,
      mensagem,
      ipAddress: req.ip || req.socket?.remoteAddress || null,
    });

    if (mailer) {
      await mailer.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO_EMAIL || "judesune@gmail.com",
        replyTo: email,
        subject: `[Portfólio] Nova mensagem de ${nome}`,
        text: `Nome: ${nome}\nE-mail: ${email}\n\nMensagem:\n${mensagem}`,
      });
    }

    return res.status(201).json({
      id: saved.id,
      message: "Mensagem enviada com sucesso! Obrigado pelo contato.",
    });
  } catch (err) {
    console.error("[contact] Error handling submission:", err);
    return res
      .status(500)
      .json({ error: "Erro interno ao salvar mensagem. Tente novamente." });
  }
});

app.get("/api/messages", async (req, res) => {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) {
    return res
      .status(503)
      .json({ error: "ADMIN_API_KEY não configurada no servidor." });
  }

  if (req.headers["x-api-key"] !== adminKey) {
    return res.status(401).json({ error: "Não autorizado." });
  }

  try {
    const messages = await listMessages(50);
    return res.json({ count: messages.length, messages });
  } catch (err) {
    console.error("[messages] Error listing messages:", err);
    return res.status(500).json({ error: "Erro ao listar mensagens." });
  }
});

async function start() {
  await initStorage();
  app.listen(PORT, () => {
    console.log(`[server] Contact API running on http://localhost:${PORT}`);
  });
}

start();
