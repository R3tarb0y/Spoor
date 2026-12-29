(() => {
  const photo = document.getElementById("lightboxImg");
  const prev = document.getElementById("prevLightboxBtn");
  const next = document.getElementById("nextLightboxBtn");
  prev.textContent = "← Sebelum";
  next.textContent = "Berikut →";
  prev.setAttribute("aria-label", "Foto sebelumnya");
  next.setAttribute("aria-label", "Foto berikutnya");
  document.getElementById("lightboxMeta").setAttribute("aria-live", "polite");
  let start;
  const reset = () => {
    start = null;
  };
  const overlay = document.getElementById("lightboxOverlay");
  overlay.addEventListener(
    "touchstart",
    (e) => {
      start =
        e.target === photo && e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  overlay.addEventListener("touchcancel", reset);
  overlay.addEventListener(
    "touchend",
    (e) => {
      const origin = start;
      reset();
      if (!origin || e.touches.length || overlay.classList.contains("hidden"))
        return;
      const end = e.changedTouches[0];
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (e.cancelable) e.preventDefault();
      (dx < 0 ? next : prev).click();
    },
    { passive: false },
  );
})();
