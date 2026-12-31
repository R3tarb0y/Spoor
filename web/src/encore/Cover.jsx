import React from "react";
export default function Cover(){
return (<>
        <section
          id="cover"
          className="relative mx-auto max-w-6xl px-5 pt-9 pb-14 sm:px-8 sm:pt-14 sm:pb-20"
        >

          <div
            className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-paperLight/20 pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paperLight/75"
          >
            <span>01 / Organized Chaos · Alt Rock Jakarta</span>
            <span className="font-mono">SPOOR / 2026 </span>
          </div>

          <div
            id="spread"
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
          >

            <div className="lg:col-span-6 relative z-10">
              <div
                className="inline-flex items-center gap-2 rounded-full border border-butterscotch/50 bg-[#14181E]/85 px-3.5 py-1 font-mono text-[11px] text-butterscotch mb-5 -rotate-1 backdrop-blur-sm"
              >
                <span className="text-signalRed font-semibold">●</span>
                <span>Alternative Rock · Jakarta</span>
              </div>

              <h1 className="sr-only">SPOOR</h1>
              <div className="mt-1 mb-2 max-w-[340px] sm:max-w-[420px]">
                <img
                  id="heroMainLogo"
                  src="/assets/media/9e335c501b0ea8.png"
                  alt="Logo resmi Band SPOOR"
                  className="w-full h-auto max-w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-rotate-1 select-none"
                />
              </div>

              <p
                className="mt-6 max-w-lg text-lg sm:text-xl leading-relaxed text-paperLight font-medium drop-shadow-sm"
              >
                Soundtrack to your&nbsp;own <em>beautiful mess.</em>
              </p>
              <p
                className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-paperLight/80"
              >
                Lima orang dari Jakarta. Satu single debut:
                <strong>Smoking Kills</strong>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  id="heroListenBtn"
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-full bg-signalRed px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paperLight shadow-lg hover:bg-signalRedDark transition-all active:scale-[0.98]"
                >
                  <svg
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Dengarkan Smoking Kills
                </button>
                <a
                  href="#/merch"
                  data-route="merch"
                  className="inline-flex items-center gap-2 rounded-full bg-butterscotch px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors shadow-lg"
                >
                  <span>Merch · Soon</span>
                </a>
                <a
                  href="https://instagram.com/spoor.wav"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-paperLight/30 bg-[#14181E]/80 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors backdrop-blur-sm"
                >
                  <span>@spoor.wav</span>
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M7 7h10v10"
                    />
                  </svg>
                </a>
              </div>

              <a
                className="stageLink"
                href="#soundcheck"
                data-home-anchor="soundcheck"
                ><span>02 / LIVE STAGE</span> Coba rhythm game →</a
              >
            </div>


            <div className="lg:col-span-6">
              <div
                id="stickerBoard"
                className="chaos-tilt-wild relative rounded-sm border border-paperLight/25 bg-paperLight text-slateInk p-2.5 shadow-[0_28px_50px_-16px_rgba(0,0,0,0.8)] lg:rotate-1 transition-transform"
              >

                <div
                  className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-butterscotch/85 border border-slateInk/20 shadow-sm"
                  aria-hidden="true"
                ></div>

                <div
                  className="relative overflow-hidden rounded-[2px] bg-slateInk aspect-[4/5] max-h-[540px] w-full"
                >
                  <img
                    src="/assets/media/4b10432613cdb6.jpg"
                    alt="Foto grup resmi kelima personel Band SPOOR dengan lensa fisheye di area parkir beton"
                    className="h-full w-full object-cover object-center max-w-full pointer-events-none select-none"
                  />

                  <div
                    id="stickerLayer"
                    className="absolute inset-0 overflow-hidden"
                  ></div>
                </div>

                <div
                  className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1"
                >
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-slateDeep"
                  >
                    FIG. 01 / GESER STIKER
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      id="addStickerBtn"
                      type="button"
                      className="rounded-full bg-signalRed px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors"
                    >
                      + Tempel Stiker
                    </button>
                    <button
                      id="clearStickersBtn"
                      type="button"
                      className="rounded-full border border-slateInk/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slateDeep hover:text-signalRed transition-colors"
                    >
                      Reset
                    </button>
                    <button type="button" id="poster">Unduh Poster ↓</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div id="ribbon">
          <a href="#/galeri" data-route="galeri" aria-label="Buka galeri konser"
            ><span className="ticker-track" aria-hidden="true"></span></a
          ><button id="pauseRibbon" aria-label="Jeda teks berjalan">Ⅱ</button>
        </div>
</>);
}
