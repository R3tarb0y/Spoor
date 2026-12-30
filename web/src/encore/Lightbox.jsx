import React from "react";
export default function Lightbox(){
return (<>

    <div
      id="lightboxOverlay"
      className="fixed inset-0 z-50 hidden items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxCaption"
    >
      <div
        id="lightboxBackdrop"
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
      ></div>
      <div
        className="relative z-10 flex w-full max-w-4xl flex-col rounded-md border border-paperLight/20 bg-[#14181E] p-3 sm:p-4 shadow-2xl"
      >
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <span
            id="lightboxMeta"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-butterscotch"
            >01 / 09 · FULL BAND</span
          >
          <button
            id="closeLightboxBtn"
            type="button"
            aria-label="Tutup lightbox galeri"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-paperLight/25 text-paperLight hover:bg-paperLight/10 transition-colors"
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
          className="relative flex items-center justify-center overflow-hidden rounded bg-black/60 max-h-[68vh]"
        >
          <img
            id="lightboxImg"

            alt="Foto galeri SPOOR"
            className="max-h-[68vh] w-auto max-w-full object-contain"
          />
        </div>
        <div
          className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1"
        >
          <p
            id="lightboxCaption"
            className="text-sm font-medium text-paperLight"
          ></p>
          <div className="flex items-center gap-2">
            <button
              id="prevLightboxBtn"
              type="button"
              className="rounded-full border border-paperLight/25 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paperLight hover:bg-paperLight/10 transition-colors"
            >
              ← Prev
            </button>
            <button
              id="nextLightboxBtn"
              type="button"
              className="rounded-full bg-butterscotch px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slateInk hover:bg-butterscotch/90 transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>

</>);
}
