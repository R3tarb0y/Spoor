import React from "react";
export default function Press(){
return (<>

    <div
      id="pressModalOverlay"
      className="fixed inset-0 z-50 hidden items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pressModalTitle"
    >
      <div
        id="pressBackdrop"
        className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
      ></div>
      <div
        className="relative z-10 w-full max-w-lg rounded-md border border-slateInk/25 bg-paperLight text-slateInk p-6 shadow-2xl"
      >
        <div
          className="flex items-start justify-between gap-4 border-b border-dashed border-slateInk/20 pb-3.5"
        >
          <div>
            <p
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-signalRed"
            >
              Electronic Press Kit
            </p>
            <h3
              id="pressModalTitle"
              className="font-display text-2xl font-bold text-slateInk"
            >
              Checklist Aset Media
            </h3>
          </div>
          <button
            id="closePressModalBtn"
            type="button"
            aria-label="Tutup modal EPK"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slateInk/20 hover:bg-khaki transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <ul className="mt-4 space-y-3 text-sm text-slateDeep">
          <li className="flex items-start gap-3">
            <span
              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss/15 font-mono text-[10px] font-bold text-moss"
              >✓</span
            >
            <span
              ><strong>Bio Resmi &amp; Profil:</strong> Tersedia di bagian
              manifesto dan drawer personel (dari Spotify SPOOR).</span
            >
          </li>
          <li className="flex items-start gap-3">
            <span
              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss/15 font-mono text-[10px] font-bold text-moss"
              >✓</span
            >
            <span
              ><strong>Tautan Streaming &amp; Sosmed:</strong> Spotify (<em
                >Smoking Kills</em
              >), Instagram <code>@spoor.wav</code>, TikTok
              <code>@spoor.wav</code>.</span
            >
          </li>
          <li className="flex items-start gap-3">
            <span
              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss/15 font-mono text-[10px] font-bold text-moss"
              >✓</span
            >
            <span
              ><strong>Foto Band &amp; Personel:</strong> Foto grup fisheye
              &amp; 5 foto aksi personel sudah terpasang di halaman ini.</span
            >
          </li>
          <li className="flex items-start gap-3">
            <span
              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss/15 font-mono text-[10px] font-bold text-moss"
              >✓</span
            >
            <span
              ><strong>Logo Resmi PNG Transparan:</strong> Logo utama &amp;
              varian garis kuning sudah terpasang rapi di halaman ini.</span
            >
          </li>
        </ul>

        <div className="mt-6 flex justify-end gap-2">
          <button
            id="copyBioBtn"
            type="button"
            className="rounded-full border border-slateInk/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slateInk hover:bg-khaki transition-colors"
          >
            Salin Bio Pendek
          </button>
          <button
            id="dismissPressBtn"
            type="button"
            className="rounded-full bg-slateInk px-5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:bg-slateDeep transition-colors"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>


    <div
      id="toast"
      className="toast-exit fixed bottom-5 left-1/2 z-[70] rounded-full border border-butterscotch/40 bg-[#12161B] px-5 py-2.5 font-mono text-xs text-paperLight shadow-xl transition-all duration-200"
      role="status"
      aria-live="polite"
    ></div>
</>);
}
