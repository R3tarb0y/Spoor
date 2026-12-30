import React from "react";
export default function Profile(){
return (<>

    <div
      id="memberDrawerOverlay"
      className="fixed inset-0 z-50 hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawerMemberName"
    >
      <div
        id="drawerBackdrop"
        className="drawer-backdrop absolute inset-0 bg-black/70 backdrop-blur-[2px] opacity-0"
      ></div>
      <aside
        id="drawerPanel"
        className="drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md translate-x-full flex-col border-l border-slateInk/20 bg-paperLight text-slateInk shadow-2xl"
      >
        <div
          className="flex items-center justify-between border-b border-dashed border-slateInk/25 px-6 py-4"
        >
          <span
            id="drawerIndex"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-slateDeep/70"
            >FRAME 01A / 05</span
          >
          <button
            id="closeDrawerBtn"
            type="button"
            aria-label="Tutup profil personel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slateInk/20 text-slateInk hover:bg-khaki transition-colors"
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

        <div className="custom-scroll flex-1 overflow-y-auto px-6 py-6">
          <div
            id="drawerAccentBar"
            className="mb-6 relative overflow-hidden rounded-sm border border-slateInk/25 aspect-[4/5] w-full bg-slateInk"
          >
            <img
              id="drawerPhoto"

              alt="Foto personel SPOOR"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-slateInk/90 via-slateInk/20 to-transparent"
            ></div>
            <div
              className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-3"
            >
              <div>
                <p
                  id="drawerInstrument"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-butterscotch"
                >
                  GUITAR
                </p>
                <h3
                  id="drawerMemberName"
                  className="mt-0.5 font-display text-3xl font-bold text-paperLight"
                >
                  Vito Rakatama
                </h3>
              </div>
              <span
                id="drawerMonogram"
                className="font-display text-4xl font-bold text-paperLight/35 select-none"
                >VR</span
              >
            </div>
          </div>

          <p
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-signalRed font-semibold mb-2"
          >
            Role / Archetype
          </p>
          <p
            id="drawerRoleTag"
            className="text-sm font-semibold text-slateInk mb-5"
          ></p>

          <p
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-slateDeep/70 mb-2"
          >
            Dari Biografi Resmi Spotify
          </p>
          <blockquote
            id="drawerBio"
            className="border-l-2 border-butterscotch pl-4 text-sm sm:text-base leading-relaxed text-slateDeep italic"
          ></blockquote>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              id="drawerVoiceBtn"
              type="button"
              className="hidden inline-flex items-center gap-2 rounded-full bg-butterscotch px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors"
            >
              <span>🔊</span>
              <span id="drawerVoiceLabel">Putar Suara Vito ("Halo!")</span>
            </button>
            <button
              id="drawerPlayPedalBtn"
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-signalRed px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors"
            >
              ⚡ Uji Suara Pedal
            </button>
          </div>

          <div
            className="mt-6 rounded border border-dashed border-slateInk/25 bg-paper p-4"
          >
            <p
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateDeep/70 mb-1.5"
            >
              35mm Fisheye Session · Jakarta
            </p>
            <p className="text-xs text-slateDeep/80 leading-relaxed">
              Gunakan tombol panah kiri/kanan pada keyboard atau tombol di bawah
              untuk berpindah ke frame personel lainnya.
            </p>
          </div>
        </div>

        <div
          className="flex items-center justify-between border-t border-dashed border-slateInk/25 px-6 py-4 bg-paper/70"
        >
          <button
            id="prevMemberBtn"
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full border border-slateInk/25 bg-paperLight px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slateInk hover:bg-khaki transition-colors"
          >
            ← Sebelumnya
          </button>
          <button
            id="nextMemberBtn"
            type="button"
            className="inline-flex items-center gap-1.5 rounded-full bg-slateInk px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:bg-slateDeep transition-colors"
          >
            Berikutnya →
          </button>
        </div>
      </aside>
    </div>

</>);
}
