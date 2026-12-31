import React, { useEffect, useState } from "react";
import { api } from "./api.js";
import "./staff.css";

const base = "/api/staff/";
const roles = { owner: "Pemilik", editor: "Editor", moderator: "Moderator" };
const labels = {
  members: "Anggota",
  verified: "Terverifikasi",
  subscribed: "Berlangganan",
  new: "Pesanan baru",
};
const statuses = { new: "Baru", contacted: "Dihubungi", closed: "Selesai" };

export default function Staff({ children }) {
  const [role, setRole] = useState(undefined);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let live = true;
    async function check() {
      try {
        const data = await api(base + "me");
        if (live) setRole(data.role);
      } catch {
        if (live) setRole(null);
      }
    }
    check();
    const timer = setInterval(check, 60000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, []);
  async function authenticate(action, data) {
    setBusy(true);
    setError("");
    try {
      setRole((await api(base + action, data)).role);
    } catch {
      setError(
        action === "login"
          ? "Gagal masuk. Periksa akun, kata sandi dan kode terbaru."
          : "Gagal keluar. Coba lagi.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (role === undefined) return <p>Memeriksa sesi…</p>;
  const warning = error && (
    <p className="club-error" role="alert">
      {error}
    </p>
  );
  if (role)
    return (
      <>
        <div className="club-actions">
          {roles[role]}
          <button disabled={busy} onClick={() => authenticate("logout", {})}>
            Keluar
          </button>
        </div>
        {warning}
        {children(role)}
      </>
    );
  return (
    <form
      className="club-card staff-login"
      onSubmit={(event) => {
        event.preventDefault();
        authenticate(
          "login",
          Object.fromEntries(new FormData(event.currentTarget)),
        );
        event.currentTarget.reset();
      }}
    >
      <h2>Masuk staf</h2>
      <label>
        Akun
        <input required name="login" autoComplete="username" />
      </label>
      <label>
        Kata sandi
        <input
          required
          type="password"
          name="password"
          autoComplete="current-password"
        />
      </label>
      <label>
        Kode autentikator
        <input
          required
          name="code"
          pattern="[0-9]{6}"
          inputMode="numeric"
          autoComplete="one-time-code"
        />
      </label>
      {warning}
      <button className="club-btn" disabled={busy}>
        Masuk
      </button>
    </form>
  );
}

function Pager({ page, total, change }) {
  return (
    <div className="club-actions">
      <button disabled={page <= 1} onClick={() => change(page - 1)}>
        Sebelumnya
      </button>
      {page} / {Math.max(1, Math.ceil(total / 20))}
      <button disabled={page * 20 >= total} onClick={() => change(page + 1)}>
        Berikutnya
      </button>
    </div>
  );
}

export function Overview({ role }) {
  const [filter, setFilter] = useState({ page: 1, inbox: 1, q: "" });
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  function update(values) {
    setFilter((old) => ({ ...old, ...values }));
  }
  useEffect(() => {
    let live = true;
    setError(false);
    api(`${base}overview?page=${filter.page}&inbox=${filter.inbox}`, {
      q: filter.q,
    })
      .then((result) => {
        if (live) setData(result);
      })
      .catch(() => {
        if (live) {
          setData(null);
          setError(true);
        }
      });
    return () => {
      live = false;
    };
  }, [filter, role]);
  async function status(id, value) {
    try {
      await api(base + "bookings/" + id, { status: value });
      update({});
    } catch {
      setError(true);
    }
  }
  return (
    <section className="staff-panel">
      <div className="club-actions">
        <h2>Ringkasan</h2>
        <button onClick={() => update({})}>Muat ulang</button>
      </div>
      {error && (
        <p role="alert" className="club-error">
          Permintaan gagal. Periksa sesi lalu muat ulang.
        </p>
      )}
      {data && (
        <div className="club-grid">
          {Object.entries(data.stats).map(([key, value]) => (
            <div key={key} className="club-card">
              <span className="club-kicker">{labels[key]}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}
      {role === "owner" && data?.members && (
        <>
          <section className="club-card">
            <h3>Anggota ({data.total})</h3>
            <form
              className="club-actions"
              onSubmit={(e) => {
                e.preventDefault();
                update({ page: 1, q: e.currentTarget.elements.query.value });
              }}
            >
              <input
                name="query"
                aria-label="Nama, surel atau kode"
                placeholder="Nama, surel atau kode"
                maxLength={150}
              />
              <button>Cari</button>
            </form>
            {data.members.map((m) => (
              <p key={m.id}>
                {m.name} · {m.email} · {m.city} · {m.code} ·{" "}
                {m.verified_at ? "Terverifikasi" : "Menunggu"}
              </p>
            ))}
            <Pager
              page={filter.page}
              total={data.total}
              change={(page) => update({ page })}
            />
          </section>
          <section className="club-card">
            <h3>Pesanan ({data.bookingTotal})</h3>
            {data.bookings.map((b) => (
              <article key={b.id}>
                <h4>
                  {b.kind} · {b.date} · {b.location}
                </h4>
                {b.name} · {b.email}
                <p>{b.note}</p>
                <label>
                  Status{" "}
                  <select
                    value={b.status}
                    onChange={(e) => status(b.id, e.target.value)}
                  >
                    {Object.entries(statuses).map(([key, text]) => (
                      <option key={key} value={key}>
                        {text}
                      </option>
                    ))}
                  </select>
                </label>
              </article>
            ))}
            <Pager
              page={filter.inbox}
              total={data.bookingTotal}
              change={(inbox) => update({ inbox })}
            />
          </section>
          <details className="club-card">
            <summary>20 aktivitas terakhir</summary>
            {data.audit.map((a) => (
              <p key={a.id}>
                {new Date(a.created_at).toLocaleString("id-ID")} · {a.role} ·{" "}
                {a.action} · {a.target}
              </p>
            ))}
          </details>
        </>
      )}
    </section>
  );
}
