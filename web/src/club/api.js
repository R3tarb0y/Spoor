export const TOPICS = {
  music: "New Noise · Rilisan",
  live: "Live Signal · Konser",
  merch: "Merch Drop",
  backstage: "Backstage",
  exclusive: "Eksklusif",
  community: "Komunitas",
};
export async function api(path, data) {
  if (!path.startsWith("/api/")) throw new Error("invalid_path");
  const options = {
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(20000),
  };
  if (data !== undefined)
    Object.assign(options, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  const res = await fetch(path, options);
  const result = await res.json().catch(() => ({ error: "invalid_response" }));
  if (!res.ok) {
    const e = new Error(result.error || "request_failed");
    e.status = res.status;
    throw e;
  }
  return result;
}
