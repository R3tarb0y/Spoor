import React from "react";
export default function Members(){
return (<>
        <section
          id="personel"
          className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 scroll-mt-16"
        >
          <div
            className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-8"
          >
            <div>
              <p
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-butterscotch mb-2"
              >
                03 / 35MM CONTACT SHEET
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-paperLight drop-shadow"
              >
                The Five Guys
              </h2>
              <p className="mt-2 max-w-xl text-sm sm:text-base text-paperLight/80">
                Pilih foto untuk membaca profil personel.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter personel berdasarkan posisi"
            >
              <button
                type="button"
                data-member-filter="all"
                className="member-filter rounded-full bg-butterscotch px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slateInk transition-colors"
              >
                Semua (5)
              </button>
              <button
                type="button"
                data-member-filter="guitar"
                className="member-filter rounded-full border border-paperLight/25 bg-[#15191F]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors"
              >
                Gitar
              </button>
              <button
                type="button"
                data-member-filter="vocals"
                className="member-filter rounded-full border border-paperLight/25 bg-[#15191F]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors"
              >
                Vokal
              </button>
              <button
                type="button"
                data-member-filter="rhythm"
                className="member-filter rounded-full border border-paperLight/25 bg-[#15191F]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors"
              >
                Rhythm
              </button>
            </div>
          </div>

          <div
            className="rounded-md bg-[#14181E]/90 backdrop-blur-md p-4 sm:p-6 shadow-2xl border border-paperLight/15"
          >
            <div
              className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-butterscotch/85"
            >
              <span>SPOOR 400TX · MELAWAI JUMP SESSION</span>
              <span className="hidden sm:inline">CLICK FRAME TO INSPECT BIO</span>
            </div>
            <div
              className="film-sprockets mb-4 rounded-sm"
              aria-hidden="true"
            ></div>

            <div
              id="membersGrid"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
            ></div>

            <div
              className="film-sprockets mt-4 rounded-sm"
              aria-hidden="true"
            ></div>
          </div>
        </section>
</>);
}
