import React from "react";
export default function Cart(){
return (<>

    <div
      id="bagDrawerOverlay"
      className="fixed inset-0 z-50 hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bagDrawerTitle"
    >
      <div
        id="bagBackdrop"
        className="drawer-backdrop absolute inset-0 bg-black/70 backdrop-blur-[2px] opacity-0"
      ></div>
      <aside
        id="bagPanel"
        className="drawer-panel absolute right-0 top-0 flex h-full w-full max-w-md translate-x-full flex-col border-l border-paperLight/15 bg-[#15191F] text-paperLight shadow-2xl"
      >
        <div
          className="flex items-center justify-between border-b border-dashed border-paperLight/20 px-6 py-4"
        >
          <div>
            <p
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-butterscotch"
            >
              DROP 01 · MOCKUP
            </p>
            <h3 id="bagDrawerTitle" className="font-display text-xl font-bold">
              Tas Pre-Order
            </h3>
          </div>
          <button
            id="closeBagBtn"
            type="button"
            aria-label="Tutup tas pre-order"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-paperLight/20 text-paperLight hover:bg-paperLight/10 transition-colors"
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

        <div
          id="bagItemsList"
          className="custom-scroll flex-1 overflow-y-auto px-6 py-5 space-y-4"
        ></div>

        <div
          className="border-t border-dashed border-paperLight/20 px-6 py-5 bg-[#101318] space-y-4"
        >
          <div className="flex items-baseline justify-between">
            <span
              className="font-mono text-xs uppercase tracking-[0.12em] text-paperLight/70"
              >Estimasi Total</span
            >
            <span
              id="bagTotalPrice"
              className="font-display text-2xl font-bold text-butterscotch"
              >Rp 0</span
            >
          </div>
          <p className="text-[11px] text-paperLight/55 leading-relaxed">
            Harga &amp; desain merupakan konsep mockup <em>pre-order</em>. Klik
            tombol di bawah untuk menyalin draft pesanan ke DM
            <code>@spoor.wav</code>.
          </p>
          <div className="flex gap-2">
            <button
              id="copyOrderBtn"
              type="button"
              className="flex-1 rounded-full bg-signalRed px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-paperLight hover:bg-signalRedDark transition-colors"
            >
              Salin Draft Pre-Order
            </button>
            <button
              id="clearBagBtn"
              type="button"
              className="rounded-full border border-paperLight/25 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight/75 hover:text-signalRed transition-colors"
            >
              Kosongkan
            </button>
          </div>
        </div>
      </aside>
    </div>

</>);
}
