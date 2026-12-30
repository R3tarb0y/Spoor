import React from "react";
export default function Shop(){
return (<>
      <div id="page-merch" className="page-view hidden min-h-[82vh]">
        <section
          id="merch"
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
              >SPOOR STORE · DROP 01</span
            >
          </div>

          <div className="rebel-panel rounded-md p-6 sm:p-8 mb-8">
            <div
              className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
            >
              <div>
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-signalRed mb-2"
                >
                  OFFICIAL CONCEPT STORE
                </p>
                <h1
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-paperLight"
                >
                  Wear the Organized Chaos
                </h1>
                <p
                  className="mt-2 max-w-2xl text-sm sm:text-base text-paperLight/75"
                >
                  Edisi perdana <em>capsule merch</em> SPOOR dengan grafis
                  neo-ekspresionis. Pilih ukuran, cek panduan ukuran di bawah,
                  lalu masukkan ke Tas Pre-Order untuk membuat draft pesan ke
                  <code>@spoor.wav</code>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  id="toggleSizeChartBtn"
                  type="button"
                  className="rounded-full border border-paperLight/30 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch hover:text-butterscotch transition-colors"
                >
                  Panduan Ukuran
                </button>
                <button
                  id="merchViewBagBtn"
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-butterscotch px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors"
                >
                  <span
                    >Lihat Tas Pre-Order (<span id="merchBagCountInline">0</span
                    >)</span
                  >
                </button>
              </div>
            </div>


            <div
              id="sizeChartBox"
              className="hidden mt-6 pt-5 border-t border-dashed border-paperLight/20"
            >
              <p
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-butterscotch mb-3"
              >
                SIZE CHART — HEAVYWEIGHT BOXY TEE (CM)
              </p>
              <div className="overflow-x-auto">
                <table
                  className="w-full max-w-md text-left font-mono text-xs text-paperLight/85"
                >
                  <thead>
                    <tr
                      className="border-b border-paperLight/20 text-paperLight/55"
                    >
                      <th className="py-2 pr-4">Size</th>
                      <th className="py-2 pr-4">Lebar Dada</th>
                      <th className="py-2 pr-4">Panjang</th>
                      <th className="py-2">Fit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-paperLight/10">
                    <tr>
                      <td className="py-2 pr-4 font-bold text-butterscotch">S</td>
                      <td className="py-2 pr-4">54 cm</td>
                      <td className="py-2 pr-4">68 cm</td>
                      <td className="py-2">Boxy</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-bold text-butterscotch">M</td>
                      <td className="py-2 pr-4">57 cm</td>
                      <td className="py-2 pr-4">70 cm</td>
                      <td className="py-2">Boxy</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-bold text-butterscotch">L</td>
                      <td className="py-2 pr-4">60 cm</td>
                      <td className="py-2 pr-4">73 cm</td>
                      <td className="py-2">Oversized</td>
                    </tr>
                    <tr>
                      <td className="py-2 pr-4 font-bold text-butterscotch">XL</td>
                      <td className="py-2 pr-4">63 cm</td>
                      <td className="py-2 pr-4">75 cm</td>
                      <td className="py-2">Oversized</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>


          <div
            className="mb-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter kategori merch"
          >
            <button
              type="button"
              data-merch-cat="all"
              className="merch-cat-btn rounded-full bg-signalRed px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-paperLight transition-colors"
            >
              Semua (3)
            </button>
            <button
              type="button"
              data-merch-cat="apparel"
              className="merch-cat-btn rounded-full border border-paperLight/25 bg-[#15191F]/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors"
            >
              Apparel
            </button>
            <button
              type="button"
              data-merch-cat="aksesoris"
              className="merch-cat-btn rounded-full border border-paperLight/25 bg-[#15191F]/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:border-butterscotch transition-colors"
            >
              Aksesoris
            </button>
          </div>

          <div
            id="merchGrid"
            className="grid grid-cols-1 gap-7 md:grid-cols-3"
          ></div>


          <div
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 rebel-panel rounded-md p-5 font-mono text-xs"
          >
            <div>
              <p
                className="text-butterscotch font-semibold uppercase tracking-wider"
              >
                01 · Sistem Pre-Order
              </p>
              <p className="mt-1 font-sans text-paperLight/70">
                Produksi batch kecil untuk menjaga kualitas sablon &amp; bahan.
              </p>
            </div>
            <div>
              <p
                className="text-butterscotch font-semibold uppercase tracking-wider"
              >
                02 · Pengiriman ID
              </p>
              <p className="mt-1 font-sans text-paperLight/70">
                Kirim dari Jakarta ke seluruh Indonesia atau ambil langsung saat
                gig.
              </p>
            </div>
            <div>
              <p
                className="text-butterscotch font-semibold uppercase tracking-wider"
              >
                03 · Konfirmasi DM
              </p>
              <p className="mt-1 font-sans text-paperLight/70">
                Salin draft dari Tas Pre-Order lalu kirim ke Instagram
                <code>@spoor.wav</code>.
              </p>
            </div>
          </div>
        </section>
      </div>
</>);
}
