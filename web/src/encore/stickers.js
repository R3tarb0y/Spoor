  const STICKER_PRESETS = [
    { text: "NOT ABOUT TRAINS", bg: "bg-signalRed text-paperLight", rot: -6 },
    { text: "JKT · 2026", bg: "bg-butterscotch text-slateInk", rot: 5 },
    {
      text: "SMOKING KILLS [E]",
      bg: "bg-slateInk text-paperLight border border-paperLight/40",
      rot: -3,
    },
    {
      text: "ORGANIZED CHAOS",
      bg: "bg-paperLight text-slateInk border border-slateInk",
      rot: 7,
    },
    { text: "SPOOR.WAV", bg: "bg-cobalt text-paperLight", rot: -8 },
    { text: "03:15 LOUD", bg: "bg-signalRed text-paperLight", rot: 4 },
  ];

export function initStickers(showToast){
  let stickerCount = 0;
  // 2. DRAGGABLE HERO STICKERS
  const stickerLayer = document.getElementById("stickerLayer");
  document.getElementById("poster").onclick = async () => {
    const img = stickerLayer.previousElementSibling;
    await Promise.all([img.decode(), document.fonts.ready]);
    const w = stickerLayer.clientWidth,
      h = stickerLayer.clientHeight;
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = Math.round((1100 * h) / w) + 206;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f2efe9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(50, 50);
    ctx.scale(1100 / w, 1100 / w);
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * scale,
      ih = img.naturalHeight * scale;
    ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih);
    for (const el of [...stickerLayer.children].sort(
      (a, b) => a.style.zIndex - b.style.zIndex,
    )) {
      const css = getComputedStyle(el),
        x = el.offsetWidth / 2,
        y = el.offsetHeight / 2;
      ctx.save();
      ctx.translate(el.offsetLeft + x, el.offsetTop + y);
      ctx.rotate(
        Math.atan2(
          new DOMMatrix(css.transform).b,
          new DOMMatrix(css.transform).a,
        ),
      );
      ctx.fillStyle = css.backgroundColor;
      ctx.fillRect(-x, -y, x * 2, y * 2);
      ctx.fillStyle = css.color;
      ctx.font = "700 " + css.fontSize + " IBM Plex Mono";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(el.innerText, 0, 0);
      ctx.restore();
    }
    ctx.restore();
    ctx.fillStyle = "#14171a";
    ctx.font = "700 84px Space Grotesk";
    ctx.fillText("SPOOR", 47, canvas.height - 53);
    ctx.textAlign = "right";
    ctx.font = "600 27px IBM Plex Mono";
    ctx.fillText(
      "01 / ORGANIZED CHAOS     JAKARTA, ID",
      1150,
      canvas.height - 65,
    );
    const link = document.createElement("a");
    link.download = "SPOOR-poster.png";
    link.href = canvas.toDataURL();
    link.click();
  };
  function spawnSticker(preset, leftPct, topPct) {
    if (!stickerLayer) return;
    stickerCount += 1;
    const el = document.createElement("div");
    el.className = `zine-sticker absolute px-2.5 py-1 rounded-[2px] font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] shadow-md ${preset.bg}`;
    el.textContent = preset.text;
    el.style.left = `${leftPct}%`;
    el.style.top = `${topPct}%`;
    el.style.transform = `rotate(${preset.rot}deg)`;
    el.style.zIndex = String(10 + stickerCount);

    let dragging = false;
    let startX = 0,
      startY = 0,
      origLeft = 0,
      origTop = 0;

    el.addEventListener("pointerdown", (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      origLeft = el.offsetLeft;
      origTop = el.offsetTop;
      stickerCount += 1;
      el.style.zIndex = String(10 + stickerCount);
    });
    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = stickerLayer.getBoundingClientRect();
      const newLeft = Math.max(
        4,
        Math.min(
          rect.width - el.offsetWidth - 4,
          origLeft + (e.clientX - startX),
        ),
      );
      const newTop = Math.max(
        4,
        Math.min(
          rect.height - el.offsetHeight - 4,
          origTop + (e.clientY - startY),
        ),
      );
      el.style.left = `${newLeft}px`;
      el.style.top = `${newTop}px`;
    });
    el.addEventListener("pointerup", () => {
      dragging = false;
    });
    el.addEventListener("pointercancel", () => {
      dragging = false;
    });
    stickerLayer.appendChild(el);
  }

  function initDefaultStickers() {
    if (!stickerLayer) return;
    stickerLayer.innerHTML = "";
    spawnSticker(STICKER_PRESETS[0], 6, 8);
    spawnSticker(STICKER_PRESETS[1], 66, 78);
  }

  document.getElementById("addStickerBtn").addEventListener("click", () => {
    const preset =
      STICKER_PRESETS[Math.floor(Math.random() * STICKER_PRESETS.length)];
    spawnSticker(
      preset,
      8 + Math.floor(Math.random() * 56),
      10 + Math.floor(Math.random() * 66),
    );
  });
  document.getElementById("clearStickersBtn").addEventListener("click", () => {
    initDefaultStickers();
    showToast("Stiker dikembalikan ke posisi awal.");
  });

initDefaultStickers();}
