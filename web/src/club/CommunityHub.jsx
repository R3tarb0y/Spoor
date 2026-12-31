import React, { useEffect, useState } from "react";
import { api } from "./api.js";
import "./communityHub.css";

const base = "/api/community";
function useHub(path, identity) {
  const [data, set] = useState(null);
  const [message, say] = useState("");
  const [busy, lock] = useState(false);
  useEffect(() => {
    let live = true;
    set(null);
    say("");
    if (identity !== false)
      api(base + path)
        .then((d) => {
          if (live) set(d);
        })
        .catch(() => {
          if (live) say("Gagal memuat komunitas.");
        });
    return () => {
      live = false;
    };
  }, [identity, path]);
  async function send(action, payload, notice = "Tersimpan.") {
    lock(true);
    say("");
    try {
      const result = await api(`${base}/${action}`, payload);
      say(result.code ? `Kode baru: ${result.code} · berlaku 8 jam` : notice);
      set(await api(base + path));
    } catch (e) {
      say(
        e.status === 409
          ? "Sudah tercatat."
          : "Gagal. Periksa isian dan akses Anda.",
      );
    } finally {
      lock(false);
    }
  }
  return [data, send, busy, <p role="status">{message}</p>];
}

function Entry({ entry }) {
  return (
    <blockquote>
      {entry.text}{" "}
      {entry.url && (
        <a
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer nofollow ugc"
        >
          Karya penggemar ↗ {new URL(entry.url).hostname}
        </a>
      )}
    </blockquote>
  );
}

function form(send, action, extra = {}) {
  return (e) => {
    e.preventDefault();
    send(
      action,
      { ...Object.fromEntries(new FormData(e.currentTarget)), ...extra },
      action === "wall" ? "Menunggu tinjauan moderator." : "Tersimpan.",
    );
  };
}

export default function CommunityHub({ member, posts = [], score }) {
  const [d, send, busy, status] = useHub("", member?.id);
  return (
    <section className="fan-hub">
      <h2>Komunitas</h2>
      {!member && <p>Masuk untuk ikut serta.</p>}
      {status}
      {d && (
        <div className="club-grid">
          <article className="club-card">
            <h3>Dinding penggemar</h3>
            {member && (
              <form onSubmit={form(send, "wall")}>
                <label>
                  Pesan publik
                  <textarea name="text" required maxLength={500} />
                </label>
                <label>
                  Tautan karya opsional (HTTPS)
                  <input type="url" name="url" maxLength={1024} />
                </label>
                <button disabled={busy}>Kirim untuk ditinjau</button>
              </form>
            )}
            {d.wall.map((x) => (
              <Entry entry={x} key={x.id} />
            ))}
          </article>
          <article className="club-card">
            <h3>Kota tujuan tur</h3>
            {member && (
              <form onSubmit={form(send, "city")}>
                <label>
                  Usulkan satu kota
                  <input name="city" required maxLength={60} />
                </label>
                <button disabled={busy}>Simpan kota</button>
              </form>
            )}
            <p>Minimal 3 permintaan per kota untuk tampil.</p>
            {Object.entries(d.cities).map(([city, n]) => (
              <div key={city}>
                {city} · {n}{" "}
                <meter
                  aria-label={city}
                  value={n}
                  max={Math.max(...Object.values(d.cities))}
                />
              </div>
            ))}
          </article>
          {posts
            .filter((p) => p.kind === "poll")
            .map((p) => (
              <article className="club-card" key={p.id}>
                <h3>{p.title}</h3>
                {p.body.split(/\r?\n/).map(
                  (label, i) =>
                    label.trim() && (
                      <button
                        key={i}
                        disabled={busy || !member || d.voted.includes(p.id)}
                        onClick={() => send("vote", { post: p.id, choice: i })}
                      >
                        {label} · {d.results[p.id]?.[i] ?? 0} suara
                      </button>
                    ),
                )}
              </article>
            ))}
          {member && (
            <article className="club-card">
              <h3>Paspor konser</h3>
              {posts
                .filter((p) => p.kind === "gig")
                .map((p) =>
                  d.stamps.includes(p.id) ? (
                    <p key={p.id}>✓ {p.title}</p>
                  ) : (
                    <form
                      key={p.id}
                      onSubmit={form(send, "stamp", { post: p.id })}
                    >
                      <label>
                        {p.title}
                        <input
                          placeholder="Kode dari kru"
                          name="code"
                          required
                          maxLength={10}
                        />
                      </label>
                      <button disabled={busy}>Ambil stempel</button>
                    </form>
                  ),
                )}
            </article>
          )}
          <article className="club-card">
            <h3>Peringkat gim</h3>
            <p>
              Skor dilaporkan pemain, tidak terverifikasi. Maksimal 1.000.000.
            </p>
            <ol>
              {d.leaders.map((x, i) => (
                <li key={i}>
                  {x.name} · {x.score}
                </li>
              ))}
            </ol>
            {member && (
              <>
                {Number.isInteger(score) && (
                  <button
                    disabled={busy}
                    onClick={() => send("score", { score })}
                  >
                    Tampilkan nama dan skor saya ({score})
                  </button>
                )}
                <button
                  disabled={busy}
                  onClick={() => send("score", { score: null })}
                >
                  Keluar dari peringkat
                </button>
              </>
            )}
          </article>
        </div>
      )}
    </section>
  );
}

export function Moderation({ role, posts = [] }) {
  const allowed = ["owner", "moderator"].includes(role);
  const [d, send, busy, status] = useHub("/stats", allowed ? role : false);
  if (!allowed) return null;
  return (
    <section className="fan-hub club-card">
      <h2>Moderasi komunitas</h2>
      {status}
      {d && (
        <>
          <p>
            Pesan {d.counts.fan_wall} · Permintaan {d.counts.city_requests} ·
            Skor {d.counts.fan_scores} · Suara {d.counts.fan_votes} · Stempel{" "}
            {d.counts.gig_stamps}
          </p>
          <h3>Kode konser · mengganti kode sebelumnya</h3>
          {posts
            .filter((p) => p.kind === "gig")
            .map((p) => (
              <button
                key={p.id}
                disabled={busy}
                onClick={() => send("code", { post: p.id })}
              >
                Buat kode · {p.title}
              </button>
            ))}
          <h3>Menunggu ({d.pending.length})</h3>
          {[...d.pending, ...d.approved].map((x) => (
            <div key={x.id}>
              <Entry entry={x} />
              {d.pending.includes(x) ? (
                <button
                  disabled={busy}
                  onClick={() =>
                    send("moderate", { id: x.id, decision: "approved" })
                  }
                >
                  Setujui
                </button>
              ) : (
                "Terbit "
              )}
              <button
                disabled={busy}
                onClick={() =>
                  send("moderate", { id: x.id, decision: "rejected" })
                }
              >
                Tolak / tarik
              </button>
            </div>
          ))}
        </>
      )}
    </section>
  );
}
