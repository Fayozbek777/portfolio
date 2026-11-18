// src/services/send.js
export async function sendToTelegram({
  name,
  email,
  phone,
  telegram,
  message,
  website,
}) {
  if (website) return true; // honeypot

  const res = await fetch("/api/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, telegram, message }),
  });

  const text = await res.text();
  if (!text) throw new Error("Empty response");

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Server returned non-JSON");
  }

  if (!res.ok) throw new Error(data.error || "Send failed");
  return data;
}
