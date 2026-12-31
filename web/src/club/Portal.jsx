import React, { useCallback, useEffect, useState } from "react";
import { api } from "./api.js";
import Membership from "./Membership.jsx";
import CommunityHub, { Moderation } from "./CommunityHub.jsx";
import Staff, { Overview } from "./Staff.jsx";
import Publisher from "./Publisher.jsx";

const links = {
  club: "Spoorter Club",
  control: "Control Room",
  privacy: "Privasi",
};
const kinds = {
  gig: "Konser",
  news: "Berita",
  release: "Rilisan",
  exclusive: "Khusus anggota",
  photo: "Foto",
  poll: "Voting",
};
function Club() {
  const [member, setMember] = useState(null),
    [posts, setPosts] = useState([]),
    [state, setState] = useState("loading");
  const refresh = useCallback(async () => {
    try {
      const [me, feed] = await Promise.all([
        api("/api/club/me"),
        api("/api/feed"),
      ]);
      setMember(me.member);
      setPosts(feed.posts);
      setState("ok");
    } catch {
      setState("error");
    }
  }, []);
  useEffect(() => {
    refresh();
  }, [refresh]);
  useEffect(() => {
    if (state === "ok" && /^#(wall|signal-\d+)$/.test(location.hash))
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [state]);
  let score = null;
  try {
    score = Number(sessionStorage.getItem("spoor.manualScore")) || null;
  } catch {}
  if (state === "loading") return <p role="status">Memuat klub…</p>;
  if (state === "error")
    return (
      <div className="club-card">
        Klub belum terhubung. Pendaftaran belum diproses.{" "}
        <button onClick={refresh}>Coba lagi</button>
      </div>
    );
  return (
    <>
      <Membership member={member} refresh={refresh} />
      <section id="signals">
        <p className="club-kicker">Dari ruang latihan</p>
        <h2>SPOOR Signal</h2>
        {!posts.length && (
          <p>Belum ada pengumuman. Kabar baru akan tampil di sini.</p>
        )}
        <div className="club-grid">
          {posts.map((p) => (
            <article className="club-card" key={p.id} id={"signal-" + p.id}>
              <small>
                {kinds[p.kind]} ·{" "}
                {new Date(p.publish_at).toLocaleDateString("id-ID")}
                {p.city ? " · " + p.city : ""}
              </small>
              <h3>{p.title}</h3>
              <p className="club-body">{p.body}</p>
              {p.url && p.url.startsWith("https://") && (
                <a href={p.url} rel="noopener noreferrer" target="_blank">
                  Buka tautan ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <div id="wall">
        <CommunityHub member={member} posts={posts} score={score} />
      </div>
    </>
  );
}
function Dashboard({ role }) {
  const [tab, set] = useState("Ringkasan"),
    [posts, update] = useState([]);
  const reload = useCallback(
    () => api("/api/control/posts").then((x) => update(x.posts)),
    [],
  );
  useEffect(() => {
    reload().catch(() => update([]));
  }, [reload]);
  return (
    <>
      <div className="club-actions">
        {[
          "Ringkasan",
          ...(role !== "moderator" ? ["Publikasi", "Signal"] : []),
          ...(role !== "editor" ? ["Moderasi"] : []),
        ].map((t) => (
          <button key={t} onClick={() => set(t)} aria-pressed={tab === t}>
            {t}
          </button>
        ))}
      </div>
      {tab === "Ringkasan" ? (
        <Overview role={role} />
      ) : tab === "Moderasi" ? (
        <Moderation role={role} posts={posts} />
      ) : (
        <Publisher
          key={tab}
          mail={tab === "Signal"}
          role={role}
          posts={posts}
          reload={reload}
        />
      )}
    </>
  );
}
function Privacy() {
  return (
    <section className="club-card">
      <h2>Data kamu di SPOOR</h2>
      <p>
        Nama dan email dipakai untuk kartu anggota, verifikasi dan akses klub.
        Kota dan tanggal ulang tahun bersifat opsional. Pilihan email promosi
        terpisah dari akses klub. Ubah topik atau berhenti lewat profil atau
        tautan dalam email.
      </p>
      <p>
        Nama panggilan dan kontribusi yang disetujui dapat terlihat di
        komunitas. Jangan tulis nomor telepon, alamat, atau informasi pribadi di
        sana. Statistik kota ditampilkan secara agregat. Cookie sesi digunakan
        untuk login. Batas pengiriman dipakai untuk mencegah spam.
      </p>
      <p>
        Permintaan booking ditujukan ke tim SPOOR dan tidak membuat kamu
        berlangganan. Spotify baru memuat pemutarnya setelah diklik. Tautan
        eksternal mengikuti kebijakan layanan masing-masing.
      </p>
      <p>
        Hapus akun lewat profil. Untuk permintaan terkait booking dan data lain,
        hubungi{" "}
        <a href="https://instagram.com/spoor.wav" rel="noreferrer">
          @spoor.wav
        </a>
        . Jangan bagikan tautan login atau kode rahasia.
      </p>
    </section>
  );
}
export default function Portal() {
  const route = location.pathname.slice(1);
  return (
    <main className="club-shell">
      <nav>
        <a href="/">← SPOOR</a>
        <a href="/club">Klub</a>
        <a href="/privacy">Privasi</a>
      </nav>
      <p className="club-kicker">
        SPOOR ✳ JAKARTA / {route === "control" ? "STAFF" : "COMMUNITY"}
      </p>
      <h1>
        {links[route]}
        <span>.</span>
      </h1>
      {route === "club" ? (
        <Club />
      ) : route === "privacy" ? (
        <Privacy />
      ) : (
        <Staff>{(role) => <Dashboard role={role} />}</Staff>
      )}
    </main>
  );
}
