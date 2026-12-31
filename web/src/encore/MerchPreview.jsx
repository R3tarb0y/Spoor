import React from 'react';

// This route is deliberately informational. The catalog and cart stay unmounted.
export default function MerchPreview() {
  return (
    <div id="page-merch" className="page-view hidden">
      <section id="merch" aria-labelledby="merch-title">
        <div className="drop-index">
          <a href="#/" data-route="home">← Kembali ke Home</a>
          <span>SPOOR / Merch</span>
        </div>
        <div className="drop-sheet">
          <div className="drop-tag">SPOOR ✳ DROP 01</div>
          <h1 id="merch-title">Coming Soon<span>.</span></h1>
          <p>Koleksi pertama SPOOR belum dijual. Kabar rilisnya akan kami umumkan di Instagram.</p>
          <a className="drop-follow" href="https://instagram.com/spoor.wav" target="_blank" rel="noopener noreferrer">Ikuti @spoor.wav ↗</a>
        </div>
      </section>
    </div>
  );
}
