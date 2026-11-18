// api/send.js
export default async function handler(req, res) {
  // CORS (на всякий случай, если фронт и api на разных доменах)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { name, email, phone, telegram, message } = req.body || {};

  if (!name || !message) {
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

  const BOT_TOKEN = process.env.BOT_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    return res.status(500).json({ ok: false, error: "Server misconfigured" });
  }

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
}
