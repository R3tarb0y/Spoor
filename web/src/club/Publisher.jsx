import React, { useState, useEffect } from "react";
import { api, TOPICS } from "./api.js";
const labels = {
  news: "Berita",
  release: "Rilisan",
  gig: "Jadwal gig",
  photo: "Foto · tautan",
  poll: "Voting setlist",
  exclusive: "Khusus anggota",
};
const initial = {
  title: "",
  body: "",
  url: "",
  city: "",
  topic: "music",
  kind: "news",
  when: "",
};
const date = (v) => new Date(v).toLocaleString("id-ID");
export default function Publisher({ mail, role, posts, reload }) {
  const [data, set] = useState(initial),
    [result, tell] = useState(""),
    [count, preview] = useState(null),
    [busy, lock] = useState(false),
    [list, show] = useState([]);
  function edit(e) {
    set({ ...data, [e.target.name]: e.target.value });
    preview(null);
    tell("");
  }
  async function refresh() {
    if (mail) show((await api("/api/control/campaigns")).campaigns);
    else await reload();
  }
  useEffect(() => {
    if (mail) refresh().catch(() => tell("Gagal memuat riwayat"));
  }, []);
  async function act(action) {
    if (busy) return;
    if (
      action === "campaigns" &&
      !confirm(`Jadwalkan Signal untuk sekitar ${count} penerima?`)
    )
      return;
    lock(true);
    tell("");
    try {
      const response = await api("/api/control/" + action, {
        ...data,
        when: data.when ? new Date(data.when).toISOString() : "",
      });
      if (action === "preview") {
        preview(response.count);
        return;
      }
      tell(
        action === "test"
          ? "Email uji masuk antrean."
          : action === "campaigns"
            ? "Signal dijadwalkan."
            : "Perubahan disimpan.",
      );
      if (["posts", "campaigns"].includes(action)) {
        set(initial);
        preview(null);
      }
      await refresh();
    } catch (err) {
      tell(
        err.message === "no_test_recipient"
          ? "Alamat email uji internal belum diatur."
          : "Tidak dapat menyelesaikan permintaan. Periksa data dan sesi.",
      );
    } finally {
      lock(false);
    }
  }
  return (
    <section>
      <h2>{mail ? "SPOOR Signal" : "Ruang publikasi"}</h2>
      <div className="club-grid">
        <form
          className="club-card"
          onSubmit={(e) => {
            e.preventDefault();
            act(mail ? "preview" : "posts");
          }}
        >
          <fieldset disabled={busy}>
            <label>
              {mail ? "Topik" : "Jenis"}
              <select
                name={mail ? "topic" : "kind"}
                value={mail ? data.topic : data.kind}
                disabled={Boolean(data.id)}
                onChange={edit}
              >
                {Object.entries(mail ? TOPICS : labels).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Judul
              <input
                name="title"
                value={data.title}
                maxLength={120}
                required
                onChange={edit}
              />
            </label>
            <label>
              {!mail && data.kind === "poll"
                ? "Judul lagu, satu per baris (2–10)"
                : "Isi"}
              <textarea
                name="body"
                value={data.body}
                rows={5}
                maxLength={4000}
                required
                onChange={edit}
              />
            </label>
            <label>
              Kota {mail ? "(kosong untuk semua)" : ""}
              <input
                name="city"
                value={data.city}
                maxLength={80}
                onChange={edit}
              />
            </label>
            {!mail && (
              <label>
                Tautan HTTPS
                <input name="url" type="url" value={data.url} onChange={edit} />
              </label>
            )}
            <label>
              Jadwal waktu lokal (kosong untuk sekarang)
              <input
                name="when"
                type="datetime-local"
                value={data.when}
                onChange={edit}
              />
            </label>
            <button>
              {mail
                ? "Pratinjau & hitung penerima"
                : data.id
                  ? "Simpan perubahan"
                  : "Terbitkan / jadwalkan"}
            </button>
          </fieldset>
          <p role="status">{result}</p>
        </form>
        <div>
          <div className="club-card">
            <small>PRATINJAU</small>
            <h3>{data.title}</h3>
            <p className="club-body">{data.body}</p>
            {mail && count !== null && (
              <>
                <p>
                  {count} penerima saat ini · persetujuan dicek ulang sebelum
                  kirim.
                </p>
                <button disabled={busy} onClick={() => act("test")}>
                  Kirim tes internal
                </button>
                {role === "owner" && (
                  <button
                    disabled={busy || !count}
                    onClick={() => act("campaigns")}
                  >
                    Jadwalkan Signal
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <div className="club-actions">
        <h3>Riwayat</h3>
        <button onClick={() => refresh().catch(() => tell("Periksa sesi"))}>
          Perbarui
        </button>
      </div>
      {(mail ? list : posts).map((p) => (
        <article className="club-card" key={p.id}>
          <strong>{p.title}</strong>
          <p>
            {date(p.send_at || p.publish_at)} · {p.state || labels[p.kind]}
          </p>
          {mail ? (
            <>
              <small>
                {Object.entries(p.counts)
                  .map(([k, n]) => k + ": " + n)
                  .join(" · ")}
              </small>
              {role === "owner" && p.state !== "cancelled" && (
                <button
                  disabled={busy}
                  onClick={() => act("campaigns/" + p.id + "/cancel")}
                >
                  Batalkan sisa antrean
                </button>
              )}
            </>
          ) : (
            <>
              {p.kind !== "poll" && (
                <button
                  onClick={() => {
                    set({ ...initial, ...p, when: "" });
                    window.scrollTo(0, 0);
                  }}
                >
                  Edit
                </button>
              )}
              <button
                disabled={busy}
                onClick={() => {
                  if (confirm("Tarik publikasi ini?"))
                    act("posts/" + p.id + "/hide");
                }}
              >
                Tarik publikasi
              </button>
            </>
          )}
        </article>
      ))}
    </section>
  );
}
