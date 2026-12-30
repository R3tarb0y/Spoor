import React from "react";
export default function Manifesto(){
return (<>
        <section
          id="manifesto"
          className="border-y border-paperLight/15 bg-[#13171D]/90 backdrop-blur-md py-16 sm:py-24 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-6 space-y-6">
                <div
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-butterscotch font-semibold"
                >
                  <span>06 / MANIFESTO &amp; SIGNAL TUNER</span>
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-paperLight"
                >
                  “We aren’t here to look good in your photos.”
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed text-paperLight/80"
                >
                  Berangkat dari Jakarta pada 2026, SPOOR memilih untuk
                  terdengar persis seperti diri mereka sendiri:
                  <em>intrusive, eccentric, and a little bit mad.</em> Gelombang
                  pendengar awal mereka paling padat terdeteksi di lima titik
                  Jabodetabek.
                </p>

                <figure
                  className="rounded-sm border border-paperLight/20 bg-paperLight text-slateInk p-2 max-w-md -rotate-1 shadow-xl"
                >
                  <div
                    className="overflow-hidden rounded-[2px] bg-slateInk"
                    data-art="2"
                  >
                    <img
                      src="/assets/media/74fb9bc868148f.webp"
                      alt="Lima personel SPOOR berpose di sekitar motor Yamaha di tepi jalan"
                      className="h-full w-full object-cover max-w-full"
                    />
                  </div>
                  <figcaption
                    className="mt-2 px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slateDeep"
                  >
                    FIG. 02 — SPOOR · NOT ABOUT TRAINS.
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="rounded-md border border-paperLight/20 bg-paperLight text-slateInk p-6 sm:p-8 shadow-2xl"
                >
                  <div
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-slateInk/20 pb-4 mb-5"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-slateInk">
                        Kota Pendengar Teratas
                      </h3>
                      <p
                        className="font-mono text-[11px] uppercase tracking-[0.12em] text-slateDeep/70 mt-0.5"
                      >
                        Klik kota untuk menyetel frekuensi sinyal
                      </p>
                    </div>
                    <span
                      id="tunerBadge"
                      className="rounded-full bg-slateInk px-3 py-1 font-mono text-[11px] font-semibold text-butterscotch"
                    >
                      98.4 MHz · Bekasi
                    </span>
                  </div>

                  <div className="mb-6 rounded bg-slateInk p-3.5 text-paperLight">
                    <div
                      className="flex items-center justify-between font-mono text-[10px] text-paperLight/60 mb-2"
                    >
                      <span>88 MHz</span>
                      <span
                        id="tunerReadoutText"
                        className="text-butterscotch font-semibold"
                        >SIGNAL LOCKED: BEKASI, ID (8 PENDENGAR)</span
                      >
                      <span>108 MHz</span>
                    </div>
                    <div
                      className="relative h-3 rounded-full bg-slateDeep overflow-hidden"
                    >
                      <div
                        className="absolute inset-0 opacity-30"
                        data-art="3"
                      ></div>
                      <div
                        id="tunerNeedle"
                        className="absolute top-0 bottom-0 w-1.5 bg-signalRed rounded-full transition-all duration-300"
                        data-art="4"
                      ></div>
                    </div>
                  </div>

                  <div id="citiesChart" className="space-y-3.5"></div>

                  <div
                    className="mt-7 border-t border-dashed border-slateInk/20 pt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-slateDeep/75"
                  >
                    <span
                      >Total Top 5 Cities:
                      <strong className="text-slateInk">34</strong> dari 38
                      pendengar bulanan</span
                    >
                    <span>SPOTIFY DATA · 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
</>);
}
