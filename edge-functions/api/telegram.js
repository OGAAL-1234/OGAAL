export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "GET") {
    return new Response(
      JSON.stringify({
        success: true,
        name: "OGAAL AI",
        service: "Telegram Agent",
        status: "running"
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  }

  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const token = env?.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return new Response("Missing TELEGRAM_BOT_TOKEN", { status: 500 });
  }

  let update;
  try {
    update = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const message = update?.message || update?.edited_message;
  const chatId = message?.chat?.id;
  const text = message?.text?.trim();

  if (!chatId || !text) {
    return new Response("OK", { status: 200 });
  }

  if (text === "/start") {
    await sendTelegramMessage(token, chatId, "Ku soo dhawoow OGAAL AI! Wax ii soo qor.");
    return new Response("OK", { status: 200 });
  }

  let reply = "Waan ka xumahay, jawaab lama helin hadda.";
  try {
    const aiRes = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(text)}`
    );
    if (aiRes.ok) {
      const aiText = (await aiRes.text()).trim();
      if (aiText) reply = aiText.slice(0, 4000);
    }
  } catch {
    reply = "Cilad ayaa ka dhacday xiriirka AI-ga.";
  }

  await sendTelegramMessage(token, chatId, reply);
  return new Response("OK", { status: 200 });
}

async function sendTelegramMessage(token, chatId, text) {
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text
    })
  });
}
