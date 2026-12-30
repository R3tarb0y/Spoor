import React, { useState, useRef } from "react";
import { bookingPayload, sendBooking } from "../booking.mjs";
const notices = {
  sending: "Mengirim…",
  sent: "Server email menerima permintaan. Tunggu balasan SPOOR untuk konfirmasi jadwal.",
  offline: "Email booking belum aktif. Salin pesan dan kirim lewat Instagram.",
  failed:
    "Pengiriman belum terkonfirmasi. Cek sebelum mengirim ulang atau gunakan DM.",
  invalid: "Periksa alamat email dan detail acara.",
  limited: "Terlalu banyak permintaan. Coba lagi dalam 10 menit.",
};
export default function Booking() {
  const [state, setState] = useState("");
  const [draft, setDraft] = useState("");
  const locked = useRef(false);
  function reset() {
    if (!locked.current) {
      setState("");
      setDraft("");
    }
  }
  async function submit(e) {
    e.preventDefault();
    if (locked.current || state === "sent") return;
    const data = bookingPayload(new FormData(e.currentTarget));
    if (!data.name || !data.location || !data.email) {
      setState("invalid");
      return;
    }
    locked.current = true;
    setState("sending");
    setDraft("");
    const status = await sendBooking(data);
    locked.current = false;
    setState(status);
    if (["failed", "offline"].includes(status))
      setDraft(
        [
          `Halo SPOOR, saya ${data.name}.`,
          data.kind,
          data.location,
          data.date || "Tanggal fleksibel",
          data.note,
          data.email,
        ].join("\n"),
      );
  }
  return (
      <form id="bookingForm"
        onSubmit={submit}
        onChange={reset}
        onReset={reset}
        method="post"
        action="/api/booking"
      >
        <fieldset disabled={state === "sending"}>
          <label>
            Nama / komunitas *
            <input id="bookName" name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            Email balasan *
            <input
              id="bookEmail" name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            Kebutuhan
            <select id="bookType" name="kind">
              <option>Live Gig / Panggung</option>
              <option>Kolaborasi Konten</option>
              <option>Liputan / Interview</option>
            </select>
          </label>
          <label>
            Tanggal acara
            <input id="bookDate" name="date" type="date" />
          </label>
          <label className="wide">
            Lokasi / venue *<input id="bookLocation" name="location" maxLength={160} required />
          </label>
          <label className="wide">
            Catatan
            <textarea id="bookNote" name="note" rows={3} maxLength={1500} />
          </label>
          <input id="bookWebsite" name="website" autoComplete="off" tabIndex={-1} hidden />
          <div className="wide actions">
            <button id="sendBooking" className="cta" disabled={state === "sent"} type="submit">
              Kirim ke SPOOR ↗
            </button>
            <button type="reset" id="resetBookingBtn">Reset</button>
          </div>
        </fieldset>
        <p role="status">{notices[state]}</p>
        {draft && (
          <textarea
            aria-label="Pesan untuk DM"
            readOnly
            rows={5}
            onFocus={(e) => e.target.select()}
            value={draft}
          />
        )}
      </form>
  );
}
