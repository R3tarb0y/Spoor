import React from "react";
export default function Teasers(){
return (<>
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <div
              className="rebel-panel group flex flex-col justify-between rounded-md p-6 sm:p-7 shadow-2xl transition-colors hover:border-butterscotch/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-signalRed mb-1.5"
                  >
                    HALAMAN TERPISAH · STORE
                  </p>
                  <h3
                    className="font-display text-2xl sm:text-3xl font-bold text-paperLight"
                  >
                    Merch Drop 01
                  </h3>
                  <p
                    className="mt-2 text-xs sm:text-sm text-paperLight/75 leading-relaxed"
                  >
                    Boxy Tee 240gsm, Raw Canvas Tote, dan Washed Dad Cap bergaya
                    neo-ekspresionis lengkap dengan <em>size chart</em> &amp;
                    tas <em>pre-order</em>.
                  </p>
                </div>
                <img
                  src="/assets/media/c09865c767b1ed.jpg"
                  alt="Preview Merch Drop 01 SPOOR"
                  className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-sm object-cover border border-paperLight/20 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div
                className="mt-6 pt-4 border-t border-dashed border-paperLight/15 flex items-center justify-between gap-3"
              >
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-butterscotch"
                  >3 Item Konsep · Mulai Rp 145rb</span
                >
                <a
                  href="#/merch"
                  data-route="merch"
                  className="inline-flex items-center gap-1.5 rounded-full bg-butterscotch px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors"
                >
                  Buka Store →
                </a>
              </div>
            </div>


            <div
              className="rebel-panel group flex flex-col justify-between rounded-md p-6 sm:p-7 shadow-2xl transition-colors hover:border-butterscotch/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-butterscotch mb-1.5"
                  >
                    HALAMAN TERPISAH · ARSIP
                  </p>
                  <h3
                    className="font-display text-2xl sm:text-3xl font-bold text-paperLight"
                  >
                    Galeri &amp; Frames
                  </h3>
                  <p
                    className="mt-2 text-xs sm:text-sm text-paperLight/75 leading-relaxed"
                  >
                    Dari panggung sampai barisan penonton. Buka foto konser dan
                    arsip visual SPOOR.
                  </p>
                </div>
                <div className="flex -space-x-4 shrink-0 pt-1">
                  <img
                    src="/assets/live/00-sm.webp"
                    className="live-preview"
                    loading="lazy"
                    alt="SPOOR di panggung"
                  />
                </div>
              </div>
              <div
                className="mt-6 pt-4 border-t border-dashed border-paperLight/15 flex items-center justify-between gap-3"
              >
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-paperLight/65"
                  ><span data-live-count=""></span> foto konser</span
                >
                <a
                  href="#/galeri"
                  data-route="galeri"
                  className="inline-flex items-center gap-1.5 rounded-full border border-paperLight/30 bg-[#14181E] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch hover:text-butterscotch transition-colors"
                >
                  Lihat Galeri →
                </a>
              </div>
            </div>
          </div>
        </section>
</>);
}
