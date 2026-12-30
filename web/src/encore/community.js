export function initCommunity(showToast){
  // 10. BECOME A SPOORTER! NEWSLETTER
  const SPOORTER_KEY = "spoor_spoorter_v1";
  const spoorterForm = document.getElementById("spoorterForm");
  const spoorterErr = document.getElementById("spoorterError");
  const spoorterPassBox = document.getElementById("spoorterPassBox");
  const spoorterPassCode = document.getElementById("spoorterPassCode");
  const spoorterPassInfo = document.getElementById("spoorterPassInfo");

  function renderSpoorterState(data) {
    if (!data) {
      spoorterForm.classList.remove("hidden");
      spoorterPassBox.classList.add("hidden");
      return;
    }
    spoorterForm.classList.add("hidden");
    spoorterPassBox.classList.remove("hidden");
    spoorterPassCode.textContent = data.code;
    spoorterPassInfo.textContent = `Selamat datang, ${data.name}! Pass ini hanya tersimpan di perangkatmu.`;
  }

  function loadSpoorter() {
    try {
      const raw = localStorage.getItem(SPOORTER_KEY);
      if (raw) renderSpoorterState(JSON.parse(raw));
    } catch (err) {}
  }

  spoorterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name =
      document.getElementById("spoorterName").value.trim() || "Spoorter";
    const email = document.getElementById("spoorterEmail").value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      spoorterErr.textContent = "Masukkan alamat email yang valid ya.";
      spoorterErr.classList.remove("hidden");
      return;
    }
    spoorterErr.classList.add("hidden");
    const code = "#SPR-" + String(Math.floor(100 + Math.random() * 899));
    const record = { name, code };
    try {
      localStorage.setItem(SPOORTER_KEY, JSON.stringify(record));
    } catch (err) {}
    renderSpoorterState(record);
    showToast("Resmi jadi Spoorter! Cek kartu keanggotaanmu.");
  });

  document.getElementById("spoorterResetBtn").addEventListener("click", () => {
    try {
      localStorage.removeItem(SPOORTER_KEY);
    } catch (err) {}
    spoorterForm.reset();
    renderSpoorterState(null);
  });

  // 11. KOLOM KOMENTAR (FAN WALL)
  const COMMENTS_KEY = "spoor_comments_v1";
  const DEFAULT_COMMENTS = [
    {
      id: "pinned-spoor",
      author: "SPOOR (@spoor.wav)",
      mood: "⚡ Official Pin",
      text: "Tinggalin jejak, kesan habis dengerin Smoking Kills, atau request kota manggung di sini!",
      time: "Pinned",
      likes: 5,
      liked: false,
      pinned: true,
    },
  ];

  let comments = DEFAULT_COMMENTS.slice();
  try {
    const saved = localStorage.getItem(COMMENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) comments = parsed.filter(c=>c && typeof c.id==='string'&&Number.isSafeInteger(c.likes)).slice(0,60);
    }
  } catch (err) {}

  function saveComments() {
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
    } catch (err) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderComments() {
    const list = document.getElementById("commentsList");
    const badge = document.getElementById("commentCountBadge");
    if (!list) return;
    if (badge) badge.textContent = `${comments.length} catatan`;

    list.innerHTML = comments
      .map(
        (c) => `
          <div class="rounded border ${c.pinned ? "border-butterscotch/40 bg-butterscotch/10" : "border-paperLight/15 bg-[#0F1318]/90"} p-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-2">
                <span class="font-display text-sm font-bold text-paperLight">${escapeHtml(c.author)}</span>
                <span class="rounded bg-paperLight/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-butterscotch">${escapeHtml(c.mood)}</span>
              </div>
              <span class="font-mono text-[10px] text-paperLight/45">${escapeHtml(c.time)}</span>
            </div>
            <p class="text-xs sm:text-sm text-paperLight/85 leading-relaxed">${escapeHtml(c.text)}</p>
            <div class="mt-2.5 flex items-center justify-between">
              <button type="button" data-like-comment="${escapeHtml(c.id)}" class="inline-flex items-center gap-1.5 rounded-full border ${c.liked ? "border-signalRed bg-signalRed/20 text-signalRed" : "border-paperLight/15 text-paperLight/65 hover:border-signalRed"} px-2.5 py-0.5 font-mono text-[10px] transition-colors">
                <span>${c.liked ? "♥" : "♡"}</span>
                <span>${escapeHtml(c.likes)}</span>
              </button>
              ${c.pinned ? "" : `<button type="button" data-del-comment="${escapeHtml(c.id)}" class="font-mono text-[10px] uppercase text-paperLight/45 hover:text-signalRed transition-colors">Hapus</button>`}
            </div>
          </div>
        `,
      )
      .join("");

    list.querySelectorAll("[data-like-comment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-like-comment");
        const target = comments.find((x) => x.id === id);
        if (!target) return;
        target.liked = !target.liked;
        target.likes += target.liked ? 1 : -1;
        saveComments();
        renderComments();
      });
    });

    list.querySelectorAll("[data-del-comment]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-comment");
        comments = comments.filter((x) => x.id !== id);
        saveComments();
        renderComments();
        showToast("Komentar dihapus.");
      });
    });
  }

  const commentForm = document.getElementById("commentForm");
  const commentErr = document.getElementById("commentError");
  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("commentAuthor").value.trim();
    const mood = document.getElementById("commentMood").value;
    const text = document.getElementById("commentText").value.trim();
    if (!author || !text) {
      commentErr.textContent = "Isi nama dan komentar dulu ya.";
      commentErr.classList.remove("hidden");
      return;
    }
    commentErr.classList.add("hidden");
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const newItem = {
      id: "c-" + Date.now(),
      author,
      mood,
      text,
      time: `Baru saja · ${hh}:${mm}`,
      likes: 0,
      liked: false,
      pinned: false,
    };
    // Insert right after pinned note
    comments.splice(1, 0, newItem);comments=comments.slice(0,60);
    saveComments();
    renderComments();
    commentForm.reset();
    showToast("Komentarmu sudah nempel di Spoorter Wall!");
  });

loadSpoorter();renderComments();}
