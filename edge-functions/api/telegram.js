
export default function onRequest(context) {
  return new Response(
    JSON.stringify({
      success: true,
      name: "OGAAL AI",
      service: "Telegram Agent",
      status: "running"
    }),
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
}
