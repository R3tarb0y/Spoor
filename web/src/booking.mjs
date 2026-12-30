const keys = ["name", "email", "kind", "location", "date", "note", "website"];
export function bookingPayload(form) {
  return Object.fromEntries(
    keys.map((key) => [key, String(form.get(key) ?? "").trim()]),
  );
}
export async function sendBooking(payload, request = fetch) {
  try {
    const response = await request("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "error",
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(18000),
    });
    if (response.status === 202 && (await response.json()).accepted === true)
      return "sent";
    return (
      { 400: "invalid", 429: "limited", 503: "offline" }[response.status] ||
      "failed"
    );
  } catch {
    return "failed";
  }
}
