// Playground: one grid of everything from the canvas projects (films, frames, icons).
// Three layouts: uniform cells, natural proportions, uniform with wide gaps. Videos play on hover.
(() => {
  const root = document.querySelector("[data-playground]");
  if (!root || !window.CASES) return;
  const grid = root.querySelector(".playground-grid");
  const switcher = root.querySelector(".playground-switch");
  const items = [];
  const push = (src, poster) => items.push({ src, poster });
  const walk = (entry) => {
    if (!entry) return;
    if (typeof entry === "string") return /\.mp4$/i.test(entry) ? push(entry, entry.replace(/\.mp4$/i, ".jpg")) : push(entry);
    if (entry.type === "film-grid") return entry.items.forEach((film) => push(film.src, film.poster));
    if (entry.items) return entry.items.forEach(walk);
    if (entry.img) return walk(entry.img);
  };
  window.CASES.filter((item) => (item.sections || []).includes("canvas")).forEach((item) => {
    (item.media || []).forEach(walk);
    (item.article || []).forEach(walk);
  });

  const touch = matchMedia("(hover: none)").matches;
  for (const item of items) {
    const cell = document.createElement("div");
    cell.className = "playground-item";
    const img = document.createElement("img");
    img.src = item.poster || item.src;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    cell.append(img);
    if (item.poster) {
      cell.classList.add("is-video");
      const video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      video.setAttribute("aria-hidden", "true");
      cell.append(video);
      const play = () => {
        if (!video.src) video.src = item.src;
        video.play().then(() => cell.classList.add("is-playing")).catch(() => {});
      };
      const stop = () => { video.pause(); cell.classList.remove("is-playing"); };
      if (touch) cell.addEventListener("click", () => (video.paused ? play() : stop()));
      else {
        cell.addEventListener("pointerenter", play);
        cell.addEventListener("pointerleave", stop);
      }
    }
    grid.append(cell);
  }

  const key = "playground-layout";
  const layouts = ["grid", "natural", "airy"];
  const setLayout = (name) => {
    if (!layouts.includes(name)) name = "grid";
    grid.dataset.layout = name;
    switcher.querySelectorAll("[data-layout]").forEach((button) => {
      const on = button.dataset.layout === name;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    });
    try { localStorage.setItem(key, name); } catch (error) { /* ignore */ }
  };
  switcher.addEventListener("click", (event) => {
    const button = event.target.closest("[data-layout]");
    if (button) setLayout(button.dataset.layout);
  });
  let saved = "grid";
  try { saved = localStorage.getItem(key) || "grid"; } catch (error) { /* ignore */ }
  setLayout(saved);
})();
