// Mount once with the Encore shell. Mode is visual; never start audio here.
const preference = "spoor:chaos:v1";
const logos = [
  "/assets/media/9e335c501b0ea8.png",
  "/assets/media/e9d7c9f25f9840.png",
];

export function setupChaos(getAnalyser, onChange, notify) {
  const button = document.getElementById("chaosModeBtn");
  const label = document.getElementById("chaosLabel");
  const logo = document.getElementById("heroMainLogo");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let requested = false;
  let enabled = false;

  function loadWhenNeeded() {
    if (!enabled || requested || motion.matches) return;
    requested = true;
    import("./chaos.js")
      .then((module) => {
        if (!enabled || motion.matches) {
          requested = false;
          return;
        }
        module.mountAtmosphere(getAnalyser);
      })
      .catch(() => {
        requested = false;
        if (enabled) notify("Chaos aktif tanpa efek 3D.");
      });
  }
  function apply(next) {
    enabled = next;
    onChange(enabled);
    document.body.classList.toggle("chaos-mode", enabled);
    logo.src = logos[Number(enabled)];
    button.setAttribute("aria-pressed", String(enabled));
    button.title = `${enabled ? "Matikan" : "Aktifkan"} Chaos Mode (C)`;
    label.textContent = `Chaos: ${enabled ? "ON" : "OFF"}`;
    document.dispatchEvent(new Event("chaoschange"));
    loadWhenNeeded();
  }
  function toggle() {
    apply(!enabled);
    try {
      localStorage.setItem(preference, enabled ? "on" : "off");
    } catch {
      /* private browsing */
    }
  }
  button.addEventListener("click", toggle);
  motion.addEventListener("change", loadWhenNeeded);
  let saved = false;
  try {
    saved = localStorage.getItem(preference) === "on";
  } catch {
    /* normal by default */
  }
  if (saved) apply(true);
  return toggle;
}
