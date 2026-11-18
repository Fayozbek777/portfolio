// server.js
import express from "express";
import "dotenv/config";

const app = express();
app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

if (!BOT_TOKEN || !CHAT_ID) {
  console.error("❌ BOT_TOKEN или CHAT_ID не заданы в .env");
  process.exit(1);
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, bot: "set", chat: "set" });
});

app.post("/api/send", async (req, res) => {
  const { name, email, phone, telegram, message } = req.body || {};

  // ✅ debug — увидишь в терминале [api]
  console.log("→ /api/send body:", req.body);

  if (!name || !message) {
    console.error("❌ Missing:", { name: !!name, message: !!message });
    return res.status(400).json({ ok: false, error: "Missing fields" });
  }

  const clean = (s, n = 1000) =>
    String(s || "")
      .slice(0, n)
      .trim();

  const safeName = clean(name, 100);
  const safeEmail = clean(email, 200);
  const safePhone = clean(phone, 30);
  const safeTelegram = clean(telegram, 50);
  const safeMsg = clean(message, 3000);

  if (safeEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) {
    return res.status(400).json({ ok: false, error: "Invalid email" });
  }

  // ✅ контакты — только заполненные, в порядке Email → Phone → telegram
  const contactLines = [];
  if (safeEmail) contactLines.push(`✉️ Email: ${safeEmail}`);
  if (safePhone) contactLines.push(`📱 Phone: ${safePhone}`);
  if (safeTelegram) contactLines.push(`     telegram : ${safeTelegram}`);
  const contactsBlock = contactLines.length
    ? contactLines.join("\n") + "\n\n"
    : "\n";

  const text =
    `📬 New message from portfolio\n\n` +
    `👤 Name: ${safeName}\n` +
    contactsBlock +
    `💬 Message:\n${safeMsg}`;

  console.log("→ Telegram payload:", {
    name: safeName,
    email: safeEmail,
    phone: safePhone,
    telegram: safeTelegram,
  });

  try {
    const tg = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          disable_web_page_preview: true,
        }),
      },
    );
    const data = await tg.json();
    if (!data.ok) {
      console.error("Telegram error:", data);
      return res
        .status(502)
        .json({ ok: false, error: data.description || "Telegram failed" });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Send error:", err);
    return res.status(500).json({ ok: false, error: "Server error" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API → http://localhost:${PORT}`));
