import React, { useState } from "react";
import { api } from "./api.js";
import "./membership.css";

async function downloadCard(member) {
  const qr = document.querySelector(".membership figure img");
  const photo = new Image();
  photo.src = "/assets/media/74fb9bc868148f.webp";
  await Promise.all([photo.decode(), qr.decode(), document.fonts.ready]);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#111418";
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.drawImage(
    photo,
    0,
    photo.naturalHeight * 0.15,
    photo.naturalWidth,
    photo.naturalWidth,
    0,
    0,
    1080,
    1080,
  );
  ctx.fillStyle = "#cb3227";
  ctx.fillRect(0, 1010, 1080, 110);
  ctx.fillStyle = "#fff4dc";
  ctx.font = "700 50px Space Grotesk";
  ctx.fillText("SPOOR   ✳   OFFICIAL SPOORTER PASS", 60, 1084, 960);
  ctx.font = "700 98px Space Grotesk";
  ctx.fillText(member.name, 60, 1290, 950);
  ctx.fillStyle = "#ffbf46";
  ctx.font = "600 46px IBM Plex Mono";
  ctx.fillText("SPR-" + String(member.id).padStart(6, "0"), 60, 1410);
  ctx.fillText(
    member.founding ? "FOUNDING SPOORTER" : "SPOORTER CLUB",
    60,
    1530,
    530,
  );
  ctx.font = "600 34px IBM Plex Mono";
  ctx.fillStyle = "#f5f0e7";
  ctx.fillText("MEMBER SINCE " + member.verified_at.slice(0, 4), 60, 1610);
  ctx.fillText("NOT ABOUT TRAINS.", 60, 1820);
  ctx.fillStyle = "#fff";
  ctx.fillRect(640, 1450, 380, 380);
  ctx.drawImage(qr, 640, 1450, 380, 380);
  const a = document.createElement("a");
  a.download = "SPOORTER.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}

const labels = {
  music: "Musik",
  live: "Konser",
  merch: "Merch",
  backstage: "Balik layar",
  exclusive: "Eksklusif",
  community: "Komunitas",
};
const actions = {
  verify: "Konfirmasi pendaftaran",
  login: "Masuk dengan tautan",
  unsubscribe: "Berhenti berlangganan",
  check: "Cek kartu",
};

export default function Membership({ member, refresh }) {
  const [mode, setMode] = useState("signup");
  const [pending, setPending] = useState(
    () => new URLSearchParams(window.location.hash.slice(1)),
  );
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const action = Object.keys(actions).find((k) => pending.has(k));
  async function submit(route, body) {
    if (busy) return;
    setBusy(true);
    try {
      const result = await api("/api/club/" + route, body);
      if (action) {
        history.replaceState(null, "", window.location.pathname);
        setPending(new URLSearchParams());
      }
      if (["signup", "resend", "login"].includes(route))
        setNotice(
          result.preview
            ? "Mode uji lokal: tautan hanya disimpan di kotak masuk pengujian server. Tidak ada email keluar."
            : "Permintaan diterima. Jika alamat sesuai, tautan akan dikirim ke email kamu.",
        );
      else if ("valid" in result)
        setNotice(result.valid ? "Kartu aktif" : "Kartu tidak aktif");
      else {
        await refresh();
        setNotice(
          route === "unsubscribe" ? "Langganan dihentikan." : "Berhasil.",
        );
      }
    } catch {
      setNotice("Gagal. Periksa isian atau minta tautan baru.");
    } finally {
      setBusy(false);
    }
  }
  function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form);
    if (member) {
      payload.topics = form.getAll("topics");
      payload.subscribed = form.has("subscribed");
      if (payload.subscribed && !payload.topics.length) {
        setNotice("Pilih minimal satu topik email.");
        return;
      }
    } else if (mode === "signup") payload.consent = form.has("consent");
    submit(member ? "preferences" : mode, payload);
  }
  return (
    <section className="club-card membership">
      <h2>{member ? "Kartu anggota" : "SPOOR Club"}</h2>
      <p role="status">{notice}</p>
      <fieldset disabled={busy}>
        {action ? (
          <button
            onClick={() =>
              submit(
                action === "check"
                  ? "check/" +
                      (/^[\w-]{43}$/.test(pending.get(action))
                        ? pending.get(action)
                        : "invalid")
                  : action === "login"
                    ? "login/confirm"
                    : action,
                action === "check" ? undefined : { token: pending.get(action) },
              )
            }
          >
            {actions[action]}
          </button>
        ) : (
          <>
            {member ? (
              <figure>
                <strong>
                  SPOOR / {member.founding ? "Founding Spoorter" : "Spoorter"} •{" "}
                  {member.name}
                </strong>
                <img
                  src="/api/club/card"
                  alt="QR untuk memeriksa status kartu"
                />
                <figcaption>
                  SPR-{String(member.id).padStart(6, "0")} ·{" "}
                  {member.city || "SPOORTER CLUB"}
                </figcaption>
                <button
                  type="button"
                  onClick={() =>
                    downloadCard(member).catch(() =>
                      setNotice("Unduhan gagal. Muat ulang kartu."),
                    )
                  }
                >
                  Unduh kartu PNG
                </button>
              </figure>
            ) : (
              <div className="club-actions">
                {Object.entries({
                  signup: "Daftar",
                  login: "Masuk",
                  resend: "Kirim ulang",
                }).map(([key, label]) => (
                  <button
                    key={key}
                    aria-pressed={mode === key}
                    onClick={() => setMode(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            <form
              key={
                member
                  ? `${member.id}-${member.subscribed}-${member.topics.join(",")}`
                  : mode
              }
              onSubmit={save}
            >
              {member ? (
                <p>{member.email}</p>
              ) : (
                <label>
                  Email
                  <input type="email" name="email" required />
                </label>
              )}
              {(member || mode === "signup") && (
                <label>
                  Nama
                  <input
                    name="name"
                    required
                    maxLength={80}
                    defaultValue={member?.name}
                  />
                </label>
              )}
              {!member && mode === "signup" && (
                <label>
                  <input type="checkbox" required name="consent" /> Saya setuju
                  data profil disimpan untuk keanggotaan dan tautan masuk
                  dikirim melalui email. Saya dapat menghapus akun kapan saja.
                </label>
              )}
              {member && (
                <>
                  <label>
                    Kota
                    <input
                      name="city"
                      maxLength={80}
                      defaultValue={member.city}
                    />
                  </label>
                  <label>
                    Ulang tahun (bulan-hari, mis. 12-31)
                    <input
                      name="birthday"
                      defaultValue={member.birthday}
                      maxLength={5}
                    />
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="subscribed"
                      defaultChecked={member.subscribed}
                    />{" "}
                    Terima kabar promosi via email (opsional)
                  </label>
                  {Object.entries(labels).map(([key, label]) => (
                    <label key={key}>
                      <input
                        type="checkbox"
                        name="topics"
                        value={key}
                        defaultChecked={member.topics.includes(key)}
                      />{" "}
                      {label}
                    </label>
                  ))}
                </>
              )}
              <button className="club-btn">
                {member ? "Simpan preferensi" : "Kirim tautan"}
              </button>
            </form>
            {member && (
              <div className="club-actions">
                <button onClick={() => submit("logout", {})}>Keluar</button>
                <button
                  onClick={() =>
                    window.confirm(
                      "Hapus akun dan data keanggotaan secara permanen?",
                    ) && submit("delete", { confirm: true })
                  }
                >
                  Hapus akun
                </button>
              </div>
            )}
          </>
        )}
      </fieldset>
    </section>
  );
}
