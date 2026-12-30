import React from "react";
export default function Gallery(){
return (<>
      <div id="page-galeri" className="page-view hidden min-h-[82vh]">
        <section
          id="galeri"
          className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <a
              href="#/"
              data-route="home"
              className="inline-flex items-center gap-2 rounded-full border border-paperLight/25 bg-[#14181E]/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paperLight/85 hover:border-butterscotch hover:text-butterscotch transition-colors"
            >
              ← Kembali ke Home
            </a>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-paperLight/60"
              >VISUAL ARCHIVE · 2026</span
            >
          </div>

          <div
            className="rebel-panel rounded-md p-6 sm:p-8 mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-butterscotch mb-2"
              >
                GALERI &amp; ARSIP VISUAL
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-paperLight"
              >
                Frames &amp; Chaos
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-paperLight/75">
                Dari panggung ke tengah penonton. Pilih foto untuk melihat
                bingkai utuh.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter galeri foto"
            >
              <div id="photoFilters"></div>
            </div>
          </div>

          <div
            id="galleryGrid"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          ></div>
        </section>
      </div>
</>);
}
