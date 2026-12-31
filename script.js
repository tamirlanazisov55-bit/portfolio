const clocks = document.querySelectorAll(".clock");
const languageOptions = document.querySelectorAll(".language-option");
const languageSwitch = document.querySelector(".language-switch");
const navPill = document.querySelector(".nav-pill");
const navLinks = document.querySelectorAll(".nav-pill a");
const aboutPanel = document.getElementById("about-panel");
const menuToggle = document.querySelector(".menu-toggle");
const aboutCloseButton = document.querySelector(".about-close");
const mobileNavQuery = window.matchMedia("(max-width: 760px)");
const isMobileNav = () => mobileNavQuery.matches;
const actionButtons = document.querySelectorAll(".action-list button, .action-list a");
const darkPillButtons = document.querySelectorAll(".nav-pill a, .language-option");
const logoLink = document.querySelector(".logo-pill");
const portraitStage = document.querySelector(".portrait-stage");
const footerScreen = document.querySelector(".footer-screen");
const footerArtifactsLayer = document.querySelector(".footer-artifacts");
const footerMessage = document.querySelector(".footer-message");
const workSections = document.querySelectorAll("[data-work-section]");
const softBlurTexts = document.querySelectorAll("[data-soft-blur]");
const i18nElements = document.querySelectorAll("[data-i18n]");
const aboutRevealElements = aboutPanel ? aboutPanel.querySelectorAll("h2, p, .action-list button, .action-list a") : [];
const aboutMotionMs = 1000;
const aboutCloseMotionMs = 700;
const workMetaMotionMs = 1800;
const workSnapDelayMs = 130;
const workSnapMotionMs = 520;
const footerArtifactCount = 34;
const footerArtifactMaxActive = 7;
const footerArtifactIntervalMs = 180;
const footerArtifactRepeatGap = 7;
const footerArtifactPopScale = 1.2;
let aboutCloseTimer;
let aboutHoverCloseTimer;
let currentLanguage = "ru";
let lastFooterArtifactAt = 0;
let footerArtifactIndex = 0;
let navLanguageTimer;
let workScrollFrame;
const recentFooterArtifacts = [];
const workCarouselState = new WeakMap();
const footerArtifactImages = new Map();
const footerArtifactCoverage = new Map();
const isHomePage = Boolean(document.querySelector(".hero"));
const languageStorageKey = "portfolio-language";

function getFooterArtifactSrc(artifactNumber, extension = "webp") {
  return `./assets/footer-artifacts/artifact-${String(artifactNumber).padStart(2, "0")}.${extension}`;
}

function preloadFooterArtifacts() {
  for (let index = 1; index <= footerArtifactCount; index += 1) {
    const image = document.createElement("img");
    image.decoding = "async";
    image.loading = "eager";
    // WebP весит в разы меньше PNG; на древних браузерах откатываемся на PNG.
    image.addEventListener("error", () => {
      if (image.dataset.fallbackApplied) return;
      image.dataset.fallbackApplied = "1";
      image.src = getFooterArtifactSrc(index, "png");
    });
    image.addEventListener("load", () => {
      // Measure visible pixels once: several source files contain large transparent margins.
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 100;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        const fit = 100 / Math.max(image.naturalWidth, image.naturalHeight);
        const width = image.naturalWidth * fit;
        const height = image.naturalHeight * fit;
        context.drawImage(image, (100 - width) / 2, (100 - height) / 2, width, height);
        const pixels = context.getImageData(0, 0, 100, 100).data;
        let left = 100, top = 100, right = 0, bottom = 0;
        for (let y = 0; y < 100; y += 1) {
          for (let x = 0; x < 100; x += 1) {
            if (pixels[(y * 100 + x) * 4 + 3] <= 16) continue;
            left = Math.min(left, x); top = Math.min(top, y);
            right = Math.max(right, x); bottom = Math.max(bottom, y);
          }
        }
        footerArtifactCoverage.set(index, Math.max(0.1, (Math.max(right - left, bottom - top) + 1) / 100));
      } catch { footerArtifactCoverage.set(index, 1); }
    }, { once: true });
    image.src = getFooterArtifactSrc(index);
    footerArtifactImages.set(index, image);
  }
}

preloadFooterArtifacts();

/* Native pointer + a softly trailing case label, offset to its right. */
const caseCursor = {
  element: null, target: null, frame: 0, lastTime: 0,
  x: 0, y: 0, targetX: 0, targetY: 0, pointerX: 0, pointerY: 0, width: 0, height: 0, scale: 1,
};
const caseCursorQuery = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");
const caseCursorReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const caseCursorLabels = { ru: "Смотреть кейс", en: "View case" };

function ensureCaseCursor() {
  if (caseCursor.element) return caseCursor.element;
  const pill = document.createElement("div");
  pill.className = "case-cursor";
  pill.setAttribute("aria-hidden", "true");
  document.body.append(pill);
  caseCursor.element = pill;
  return pill;
}

function caseCursorLabel() {
  return caseCursorLabels[document.documentElement.lang === "en" ? "en" : "ru"];
}

function readDisplayScale() {
  const value = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--display-scale"),
  );
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function setCaseCursorDestination(event) {
  caseCursor.pointerX = event.clientX;
  caseCursor.pointerY = event.clientY;
  const margin = 12;
  const gap = 18 * caseCursor.scale;
  const rightX = event.clientX + gap;
  // Keep the label readable at the viewport edge; use the left side if needed.
  const x = rightX + caseCursor.width <= window.innerWidth - margin
    ? rightX : event.clientX - gap - caseCursor.width;
  caseCursor.targetX = Math.max(margin, Math.min(x, window.innerWidth - margin - caseCursor.width));
  caseCursor.targetY = Math.max(margin, Math.min(
    event.clientY - caseCursor.height / 2,
    window.innerHeight - margin - caseCursor.height,
  ));
}

function paintCaseCursor() {
  if (!caseCursor.element) return;
  caseCursor.element.style.transform = `translate3d(${caseCursor.x}px, ${caseCursor.y}px, 0) scale(${caseCursor.scale})`;
}

function moveCaseCursor(time) {
  caseCursor.frame = 0;
  if (!caseCursor.target) return;
  const elapsed = caseCursor.lastTime ? Math.max(0, time - caseCursor.lastTime) : 1000 / 60;
  caseCursor.lastTime = time;
  // Time-based easing keeps the same soft delay at 60Hz and 120Hz.
  const blend = caseCursorReducedMotion.matches ? 1 : 1 - Math.exp(-elapsed / 90);
  caseCursor.x += (caseCursor.targetX - caseCursor.x) * blend;
  caseCursor.y += (caseCursor.targetY - caseCursor.y) * blend;
  const settled = Math.hypot(caseCursor.targetX - caseCursor.x, caseCursor.targetY - caseCursor.y) < 0.1;
  if (settled) {
    caseCursor.x = caseCursor.targetX;
    caseCursor.y = caseCursor.targetY;
    caseCursor.lastTime = 0;
  }
  paintCaseCursor();
  if (!settled) caseCursor.frame = requestAnimationFrame(moveCaseCursor);
}

function showCaseCursor(event, card) {
  const pill = ensureCaseCursor();
  caseCursor.target = card;
  pill.textContent = caseCursorLabel();
  caseCursor.scale = readDisplayScale();
  caseCursor.width = pill.offsetWidth * caseCursor.scale;
  caseCursor.height = pill.offsetHeight * caseCursor.scale;
  setCaseCursorDestination(event);
  caseCursor.x = caseCursor.targetX;
  caseCursor.y = caseCursor.targetY;
  caseCursor.lastTime = 0;
  paintCaseCursor();
  pill.classList.add("is-visible");
}

function hideCaseCursor() {
  caseCursor.target = null;
  if (caseCursor.frame) cancelAnimationFrame(caseCursor.frame);
  caseCursor.frame = 0;
  caseCursor.lastTime = 0;
  if (caseCursor.element) caseCursor.element.classList.remove("is-visible");
}

function initCaseCursor() {
  function hoveredCard(event) {
    if (!caseCursorQuery.matches || event.pointerType === "touch") return null;
    return event.target instanceof Element ? event.target.closest(".project-card") : null;
  }
  document.addEventListener("pointerover", (event) => {
    const card = hoveredCard(event);
    if (card && card !== caseCursor.target) showCaseCursor(event, card);
  }, { passive: true });

  document.addEventListener("pointerout", (event) => {
    const card = event.target instanceof Element ? event.target.closest(".project-card") : null;
    if (!card || !caseCursor.target) return;
    if (event.relatedTarget instanceof Node && card.contains(event.relatedTarget)) return;
    hideCaseCursor();
  }, { passive: true });

  document.addEventListener("pointermove", (event) => {
    const card = hoveredCard(event);
    if (!card) {
      if (caseCursor.target) hideCaseCursor();
      return;
    }
    if (card !== caseCursor.target) {
      showCaseCursor(event, card);
      return;
    }
    setCaseCursorDestination(event);
    if (caseCursorReducedMotion.matches) {
      if (caseCursor.frame) cancelAnimationFrame(caseCursor.frame);
      caseCursor.frame = 0;
      caseCursor.lastTime = 0;
      caseCursor.x = caseCursor.targetX;
      caseCursor.y = caseCursor.targetY;
      paintCaseCursor();
    } else if (!caseCursor.frame) {
      caseCursor.lastTime = performance.now();
      caseCursor.frame = requestAnimationFrame(moveCaseCursor);
    }
  }, { passive: true });

  document.addEventListener("pointerleave", hideCaseCursor, { passive: true });
  window.addEventListener("scroll", () => {
    if (!caseCursor.target) return;
    const card = document.elementFromPoint(caseCursor.pointerX, caseCursor.pointerY)?.closest(".project-card");
    if (card && caseCursorQuery.matches) caseCursor.target = card;
    else hideCaseCursor();
  }, { passive: true });
  window.addEventListener("resize", hideCaseCursor, { passive: true });
  window.addEventListener("blur", hideCaseCursor);
  window.addEventListener("pagehide", hideCaseCursor);
  document.addEventListener("visibilitychange", () => { if (document.hidden) hideCaseCursor(); });
  caseCursorQuery.addEventListener?.("change", () => { if (!caseCursorQuery.matches) hideCaseCursor(); });
}

initCaseCursor();

// Interaction audio and the persistent mute control live in sound.js.

// Масштаб интерфейса считается в scale.js (грузится первым, до стилей):
// там же мягкая кривая роста и параметр ?scale= для проверки на конкретном мониторе.
function getDisplayScale() {
  return window.portfolioScale ? window.portfolioScale.compute() : 1;
}

function updateDisplayScale() {
  if (window.portfolioScale) {
    window.portfolioScale.apply();
    return;
  }
  document.documentElement.style.setProperty("--display-scale", "1");
}

updateDisplayScale();

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

// Время на сайте всегда по Саранску: город живёт в московском времени (UTC+3),
// перехода на летнее время нет. Часовой пояс системного времени посетителя
// не используется — только эта константа.
const SITE_TIME_ZONE = "Europe/Moscow";

function createSiteClock() {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      timeZone: SITE_TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  } catch {
    // Экзотический браузер без базы часовых поясов: считаем руками от UTC+3
    return {
      formatToParts(date) {
        const shifted = new Date(date.getTime() + 3 * 60 * 60 * 1000);
        const pad = (n) => String(n).padStart(2, "0");
        return [
          { type: "hour", value: pad(shifted.getUTCHours()) },
          { type: "minute", value: pad(shifted.getUTCMinutes()) },
          { type: "second", value: pad(shifted.getUTCSeconds()) },
        ];
      },
    };
  }
}

const formatter = createSiteClock();

const copy = {
  ru: {
    "nav.about": "Обо мне",
    "nav.projects": "Проекты",
    "nav.malbert": "Холст",
    "nav.playground": "Песочница",
    "nav.contact": "Связь со мной",
    "hero.name": "Азисов Тамирлан",
    "about.hello.title": "Привет",
    "about.hello.body1":
      "Бренд-дизайнер с 4+ годами в digital. Делаю айдентику, сайты и интерфейсы для tech-продуктов — от визуальной идеи до гайдлайнов и дизайн-систем, с которыми команды и AI-инструменты развивают продукт дальше.",
    "about.education.title": "Образование",
    "about.education.item1": "UpRock — веб-дизайн",
    "about.education.item2": "Наука дизайна — композиция и сетки",
    "about.education.item3": "videosmile — Adobe Illustrator",
    "about.education.item4": "МГУ им. Н. П. Огарёва — высшее экономическое",
    "about.experience.title": "Опыт",
    "about.experience.item2": "Only — UX/UI designer",
    "about.contacts.title": "Контакты",
    "about.contacts.linkedin": "Linkedin",
    "footer.title": "Есть проект или вопрос?",
    "footer.touch": "Связаться",
    "footer.telegram": "Написать в Telegram",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.malbert": "Canvas",
    "nav.playground": "Playground",
    "nav.contact": "Contacts",
    "hero.name": "Azisov Tamirlan",
    "about.hello.title": "Hello",
    "about.hello.body1":
      "Brand designer with 4+ years in digital. I create identities, websites and interfaces for tech products — from the visual idea to guidelines and design systems that teams and AI tools use to grow the product.",
    "about.education.title": "Education",
    "about.education.item1": "UpRock — web design",
    "about.education.item2": "Science of Design — composition and grids",
    "about.education.item3": "videosmile — Adobe Illustrator",
    "about.education.item4": "Ogarev Mordovia State University — degree in economics",
    "about.experience.title": "Experience",
    "about.experience.item2": "Only — UX/UI designer",
    "about.contacts.title": "Contacts",
    "about.contacts.linkedin": "LinkedIn",
    "footer.title": "Do you have a project or question?",
    "footer.touch": "Get in touch",
    "footer.telegram": "Write on Telegram",
  },
};

function getSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    return copy[savedLanguage] ? savedLanguage : "ru";
  } catch {
    return "ru";
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem(languageStorageKey, language);
  } catch {
    // Ignore storage failures and keep the in-page language switch working.
  }
}

function setLanguageControls(language) {
  if (languageSwitch) {
    languageSwitch.dataset.active = language;
  }

  for (const item of languageOptions) {
    const isActive = item.textContent.trim().toLowerCase() === language;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  }
}

let clockAnchor = null;
let clockSyncPending = false;

async function syncClock() {
  if (clockSyncPending || location.protocol === "file:") return;
  clockSyncPending = true;
  const started = performance.now();
  try {
    const response = await fetch(new URL("./", document.baseURI), {
      method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(5000),
    });
    const serverTime = Date.parse(response.headers.get("Date"));
    const age = Math.max(0, Number(response.headers.get("Age")) || 0);
    if (response.ok && Number.isFinite(serverTime)) {
      const received = performance.now();
      clockAnchor = { time: serverTime + age * 1000 + (received - started) / 2, at: received };
      updateClock();
    }
  } catch { /* Keep the Moscow clock usable offline. */ }
  finally { clockSyncPending = false; }
}

function updateClock() {
  const instant = clockAnchor ? new Date(clockAnchor.time + performance.now() - clockAnchor.at) : new Date();
  const parts = formatter.formatToParts(instant);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  for (const clock of clocks) {
    clock.textContent = `${values.hour}:${values.minute}:${values.second}`;
  }
}

updateClock();
setInterval(updateClock, 1000);
syncClock();
setInterval(syncClock, 5 * 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncClock(); });

function renderSoftBlurText(element, value = element.textContent) {
  const text = value.replace(/\s+/g, " ").trim();
  const fragment = document.createDocumentFragment();

  element.setAttribute("aria-label", text);

  Array.from(text).forEach((char, index) => {
    // Пробел оставляем обычным текстом: у него та же ширина, что и в обычной строке,
    // поэтому после анимации текст не «прыгает» при сборке обратно.
    if (char === " ") {
      fragment.append(document.createTextNode(" "));
      return;
    }

    const span = document.createElement("span");
    span.className = "soft-blur-char";
    span.style.setProperty("--soft-blur-index", index);
    span.setAttribute("aria-hidden", "true");
    span.textContent = char;
    fragment.append(span);
  });

  element.textContent = "";
  element.append(fragment);
}

function setElementText(element, value) {
  if (element.matches("[data-soft-blur]")) {
    const pending = softBlurSettleTimers.get(element);
    if (pending) {
      clearTimeout(pending);
      softBlurSettleTimers.delete(element);
    }
    element.classList.remove("is-visible");
    delete element.dataset.softBlurSettled;
    renderSoftBlurText(element, value);
    return;
  }

  element.textContent = value;
}

const softBlurSettleTimers = new WeakMap();

function motionMs(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const value = parseFloat(raw);
  if (!Number.isFinite(value)) return fallback;
  return raw.endsWith("ms") ? value : value * 1000;
}

/**
 * Собирает разбитый на буквы текст обратно в обычный.
 *
 * Пока текст разбит, каждая буква — отдельный inline-block со своим
 * filter/transform, а значит и со своим слоем растеризации: сглаживание
 * у букв получается разным и слово выглядит будто набранным вразнобой.
 * Анимация нужна только в момент появления, после неё возвращаем нормальный текст.
 */
function settleSoftBlurText(element) {
  const timer = softBlurSettleTimers.get(element);
  if (timer) {
    clearTimeout(timer);
    softBlurSettleTimers.delete(element);
  }
  if (!element.querySelector(".soft-blur-char")) return;

  const label = element.getAttribute("aria-label");
  if (!label) return;

  element.classList.remove("is-visible");
  element.textContent = label;
  element.dataset.softBlurSettled = "1";
}

function startSoftBlurText(element) {
  element.classList.remove("is-visible");
  delete element.dataset.softBlurSettled;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  requestAnimationFrame(() => {
    element.classList.add("is-visible");

    if (reducedMotion) {
      settleSoftBlurText(element);
      return;
    }

    const chars = element.querySelectorAll(".soft-blur-char").length;
    const stagger = motionMs("--motion-soft-blur-stagger", 15);
    const duration = motionMs("--motion-soft-blur", 900);
    const settleAt = Math.max(0, chars - 1) * stagger + duration + 80;

    const previous = softBlurSettleTimers.get(element);
    if (previous) clearTimeout(previous);
    softBlurSettleTimers.set(
      element,
      window.setTimeout(() => settleSoftBlurText(element), settleAt),
    );
  });
}

// Мягкая смена текста при переключении языка — только для видимых элементов
function softSwap(element) {
  if (!element.animate || element.closest(".nav-pill, .language-switch")) return;
  const rect = element.getBoundingClientRect();
  if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) return;
  if (Number(getComputedStyle(element).opacity) === 0) return;
  element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
}

function applyLanguage(language, { persist = false } = {}) {
  if (!copy[language]) return;

  currentLanguage = language;
  document.documentElement.lang = language;
  setLanguageControls(language);

  if (persist) {
    saveLanguage(language);
  }

  for (const element of i18nElements) {
    const key = element.dataset.i18n;
    const value = copy[language][key];
    if (!value) continue;

    const changed = element.textContent !== value;
    setElementText(element, value);
    if (changed && !element.matches("[data-soft-blur]")) softSwap(element);

    if (element.matches("[data-soft-blur]")) {
      startSoftBlurText(element);
    }
  }

  for (const element of document.querySelectorAll("[data-ru]")) {
    const next = element.dataset[language] || element.dataset.ru;
    if (element.textContent === next) continue;
    element.textContent = next;
    softSwap(element);
  }

  if (aboutPanel) {
    aboutPanel.setAttribute("aria-label", copy[language]["nav.about"]);
  }

  for (const section of workSections) {
    const state = workCarouselState.get(section);
    updateWorkSection(section, state?.activeIndex || getWorkActiveIndex(section), { animate: false });
  }
}

function animateNavLanguageChange(language) {
  clearTimeout(navLanguageTimer);

  if (!navPill || isMobileNav() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyLanguage(language, { persist: true });
    return;
  }

  const initialWidth = navPill.offsetWidth;
  const collapsedWidth = Math.max(132, initialWidth * 0.66);

  navPill.classList.remove("is-language-expanding");
  navPill.style.width = `${initialWidth}px`;
  navPill.offsetWidth;
  navPill.classList.add("is-language-collapsing");
  navPill.style.width = `${collapsedWidth}px`;

  navLanguageTimer = window.setTimeout(() => {
    applyLanguage(language, { persist: true });
    const targetWidth = navPill.scrollWidth;

    navPill.classList.remove("is-language-collapsing");
    navPill.classList.add("is-language-expanding");
    navPill.style.width = `${targetWidth}px`;

    navLanguageTimer = window.setTimeout(() => {
      navPill.classList.remove("is-language-expanding");
      navPill.style.width = "";
    }, 520);
  }, 240);
}

for (const element of softBlurTexts) {
  renderSoftBlurText(element);
}

aboutRevealElements.forEach((element, index) => {
  element.classList.add("about-reveal");
  element.style.setProperty("--about-reveal-index", index);
  element.style.setProperty("--about-reveal-reverse-index", aboutRevealElements.length - index - 1);
});

if ("IntersectionObserver" in window) {
  const softBlurObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        startSoftBlurText(entry.target);
        softBlurObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.62 },
  );

  for (const element of softBlurTexts) {
    softBlurObserver.observe(element);
  }
} else {
  for (const element of softBlurTexts) {
    startSoftBlurText(element);
  }
}

applyLanguage(getSavedLanguage());
requestAnimationFrame(() => {
  languageSwitch?.classList.add("is-ready");
});

function resetHomeState() {
  updateDisplayScale();
  closeAboutPanel({ immediate: true });

  for (const item of navLinks) {
    item.classList.remove("is-active");
  }

  history.replaceState(null, "", location.pathname + location.search);
  window.scrollTo(0, 0);
}

window.addEventListener("pageshow", () => {
  if (isHomePage && ["#projects", "#canvas", "#contact"].includes(location.hash)) {
    const section = document.getElementById(location.hash.slice(1));
    history.replaceState(null, "", location.pathname + location.search);
    updateDisplayScale();
    section?.scrollIntoView({ behavior: "instant" });
    setRouteNavActive();
    return;
  }

  if (isHomePage) {
    resetHomeState();
    return;
  }

  updateDisplayScale();
  setRouteNavActive();
});

if (logoLink) {
  logoLink.addEventListener("pointerenter", () => {
    logoLink.classList.add("is-hovered");
  });

  logoLink.addEventListener("pointerleave", () => {
    logoLink.classList.remove("is-hovered");
  });

  logoLink.addEventListener("click", (event) => {
    event.preventDefault();
    if (isHomePage) {
      resetHomeState();
      location.reload();
      return;
    }

    location.href = "./";
  });
}

function isAboutPanelOpen() {
  return Boolean(aboutPanel && !aboutPanel.hidden && aboutPanel.classList.contains("is-visible"));
}

function openAboutPanel() {
  if (!aboutPanel) return;

  clearTimeout(aboutCloseTimer);
  aboutPanel.hidden = false;
  aboutPanel.classList.remove("is-visible", "is-opening", "is-closing");
  setAboutRevealPositions();

  requestAnimationFrame(() => {
    aboutPanel.classList.add("is-visible", "is-opening");
    aboutCloseTimer = setTimeout(() => {
      aboutPanel.classList.remove("is-opening");
    }, aboutMotionMs);
  });
}

// Положение каждого блока по высоте панели (0 — верх, 1 — низ),
// чтобы текст появлялся и исчезал вместе с краем раскрывающейся панели.
function setAboutRevealPositions() {
  const panelRect = aboutPanel.getBoundingClientRect();
  const height = panelRect.height || 1;
  for (const element of aboutRevealElements) {
    const rect = element.getBoundingClientRect();
    const pos = Math.min(1, Math.max(0, (rect.top + rect.height / 2 - panelRect.top) / height));
    element.style.setProperty("--about-pos", pos.toFixed(3));
  }
}

function closeAboutPanel({ immediate = false } = {}) {
  if (!aboutPanel) return;

  clearTimeout(aboutCloseTimer);

  if (immediate || aboutPanel.hidden) {
    aboutPanel.hidden = true;
    aboutPanel.classList.remove("is-visible", "is-opening", "is-closing");
    return;
  }

  aboutPanel.classList.remove("is-opening");
  aboutPanel.classList.add("is-closing");
  aboutCloseTimer = setTimeout(() => {
    aboutPanel.hidden = true;
    aboutPanel.classList.remove("is-visible", "is-closing");
  }, aboutCloseMotionMs);
}

const homeSections = [...document.querySelectorAll(".home-projects[id], .footer-screen[id]")];

for (const link of navLinks) {
  const sectionName = link.getAttribute("href").split("#")[1];
  if (!["projects", "canvas", "contact"].includes(sectionName)) continue;
  link.addEventListener("click", (event) => {
    const target = document.getElementById(sectionName);
    if (!target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
}

function getHomeSectionHref() {
  const line = window.innerHeight * 0.4;
  const current = homeSections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= line && rect.bottom > line;
  });
  return current && current.id === "projects" ? "./#projects" : "";
}

function getRouteActiveHref() {
  const sectionHref = getHomeSectionHref();
  if (isHomePage) return sectionHref;
  const route = document.body.dataset.route;
  if (route === "projects") return "./#projects";
  if (route === "canvas" || route === "playground") return "./playground";
  if (route === "about" || route === "cv") return "./about";
  return "";
}

let homeSpyFrame;
window.addEventListener("scroll", () => {
  if (!homeSections.length || homeSpyFrame) return;
  homeSpyFrame = requestAnimationFrame(() => {
    homeSpyFrame = null;
    if (aboutPanel && !aboutPanel.hidden) return;
    setRouteNavActive();
  });
});

function setRouteNavActive() {
  const routeHref = getRouteActiveHref();

  for (const item of navLinks) {
    const active = Boolean(routeHref) && item.getAttribute("href") === routeHref;
    item.classList.remove("is-active");
    if (active) item.setAttribute("aria-current", routeHref.endsWith("#contact") ? "location" : "page");
    else item.removeAttribute("aria-current");
  }
}

function scheduleAboutClose() {
  clearTimeout(aboutHoverCloseTimer);
  aboutHoverCloseTimer = setTimeout(() => {
    closeAboutPanel();
    setRouteNavActive();
  }, 120);
}

function cancelAboutClose() {
  clearTimeout(aboutHoverCloseTimer);
}

function openAboutFromHover() {
  if (!aboutPanel) return;

  cancelAboutClose();
  setRouteNavActive();
  openAboutPanel();
}

for (const option of languageOptions) {
  option.addEventListener("click", () => {
    const language = option.textContent.trim().toLowerCase();
    if (language === currentLanguage) return;

    if (languageSwitch) {
      languageSwitch.dataset.active = language;
    }

    for (const item of languageOptions) {
      const isActive = item === option;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    }

    animateNavLanguageChange(language);
  });
}

function setMenuOpen(open) {
  document.body.classList.toggle("is-menu-open", open);
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? (currentLanguage === "en" ? "Close menu" : "Закрыть меню") : (currentLanguage === "en" ? "Menu" : "Меню"));
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = !document.body.classList.contains("is-menu-open");
    if (open) closeAboutPanel();
    setMenuOpen(open);
  });
}

mobileNavQuery.addEventListener?.("change", () => setMenuOpen(false));

if (aboutCloseButton) {
  aboutCloseButton.addEventListener("click", () => {
    closeAboutPanel();
    setRouteNavActive();
  });
}

function setAboutNavActive() {
  for (const item of navLinks) {
    item.classList.remove("is-active");
  }
}

for (const link of navLinks) {
  link.addEventListener("click", (event) => {
    if (isMobileNav()) setMenuOpen(false);
    if (link.target === "_blank") return;
    const opensAbout = link.dataset.panel === "about";

    if (opensAbout) {
      event.preventDefault();
      cancelAboutClose();
      if (isAboutPanelOpen() && !aboutPanel.classList.contains("is-closing")) {
        closeAboutPanel();
        setRouteNavActive();
      } else {
        openAboutPanel();
        setAboutNavActive();
      }
    } else {
      closeAboutPanel();
      for (const item of navLinks) {
        item.classList.remove("is-active");
      }
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("is-menu-open")) setMenuOpen(false);
  if (event.key !== "Escape" || !aboutPanel || aboutPanel.hidden) return;

  closeAboutPanel();
  setRouteNavActive();
});

document.addEventListener("pointerdown", (event) => {
  if (
    document.body.classList.contains("is-menu-open") &&
    !event.target.closest(".nav-pill, .menu-toggle")
  ) {
    setMenuOpen(false);
  }
  if (!aboutPanel || aboutPanel.hidden) return;
  if (aboutPanel.contains(event.target)) return;
  if (event.target.closest(".nav-pill")) return;

  closeAboutPanel();
  setRouteNavActive();
});

window.addEventListener("resize", () => {
  updateDisplayScale();
  for (const section of workSections) {
    const state = workCarouselState.get(section);
    updateWorkSection(section, state?.activeIndex || 0, { animate: false });
  }
});

window.addEventListener("scroll", () => {
  if (workScrollFrame) return;

  workScrollFrame = requestAnimationFrame(() => {
    for (const section of workSections) {
      const rect = section.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const state = workCarouselState.get(section);
        updateWorkSection(section, state?.activeIndex || 0, { animate: false });
      }
    }

    workScrollFrame = null;
  });
});

if (portraitStage) {
  portraitStage.addEventListener("pointerenter", () => {
    portraitStage.classList.add("is-hovered");
  });

  portraitStage.addEventListener("pointerleave", () => {
    portraitStage.classList.remove("is-hovered");
  });
}

for (const button of actionButtons) {
  button.addEventListener("pointerenter", () => {
    button.classList.add("is-hovered");
  });

  button.addEventListener("pointerleave", () => {
    button.classList.remove("is-hovered");
  });
}

for (const button of darkPillButtons) {
  button.addEventListener("pointerenter", () => {
    button.classList.add("is-hovered");
  });

  button.addEventListener("pointerleave", () => {
    button.classList.remove("is-hovered");
  });
}

function getWorkStep(section) {
  const firstCard = section.querySelector(".work-card");
  const styles = getComputedStyle(section);
  const gap = Number.parseFloat(styles.getPropertyValue("--work-card-gap")) || 10;

  return firstCard ? firstCard.offsetHeight + gap : 460;
}

function getWorkCardText(card, key) {
  const languageKey = currentLanguage === "en" ? `${key}En` : key;
  return card.dataset[languageKey] || card.dataset[key] || "";
}

function updateWorkMeta(section, activeCard) {
  const title = section.querySelector("[data-work-title]");
  const subtitle = section.querySelector("[data-work-subtitle]");
  const primary = section.querySelector("[data-work-primary]");
  const secondary = section.querySelector("[data-work-secondary]");

  if (title) title.textContent = getWorkCardText(activeCard, "title");

  if (subtitle) {
    const subtitleText = getWorkCardText(activeCard, "subtitle");
    subtitle.textContent = subtitleText;
    subtitle.hidden = !subtitleText;
  }

  if (primary) {
    const primaryText = getWorkCardText(activeCard, "primaryLabel");
    primary.textContent = primaryText;
    primary.hidden = !primaryText;
    primary.setAttribute("href", activeCard.dataset.primaryHref || "#");
  }

  if (secondary) {
    const secondaryText = getWorkCardText(activeCard, "secondaryLabel");
    secondary.textContent = secondaryText;
    secondary.hidden = !secondaryText;
    secondary.setAttribute("href", activeCard.dataset.secondaryHref || "#");
  }

  if (primary?.parentElement) {
    const hasPrimaryAction = !primary.hidden && Boolean(primary.textContent);
    const hasSecondaryAction = Boolean(secondary && !secondary.hidden && secondary.textContent);
    primary.parentElement.classList.toggle("has-single-action", hasPrimaryAction && !hasSecondaryAction);
  }
}

function getWorkCards(section) {
  return Array.from(section.querySelectorAll(".work-card"));
}

function getWorkActiveIndex(section) {
  const carousel = section.querySelector("[data-work-carousel]");
  if (!carousel) return 0;

  return Math.round(carousel.scrollTop / getWorkStep(section));
}

function clampWorkIndex(section, index) {
  const cards = getWorkCards(section);
  return Math.min(cards.length - 1, Math.max(0, index));
}

function getWorkSnapTop(section, index) {
  return clampWorkIndex(section, index) * getWorkStep(section);
}

function updateWorkSection(section, activeIndex = getWorkActiveIndex(section), { animate = true } = {}) {
  const carousel = section.querySelector("[data-work-carousel]");
  const cards = getWorkCards(section);
  const state = workCarouselState.get(section);
  const safeActiveIndex = clampWorkIndex(section, activeIndex);
  const activeCard = cards[safeActiveIndex];
  const shouldAnimateMeta = animate && state?.renderedActiveIndex !== safeActiveIndex;

  if (!cards.length || !activeCard) return;

  if (carousel && !animate) {
    carousel.scrollTop = getWorkSnapTop(section, safeActiveIndex);
  }

  cards.forEach((card, index) => {
    const depthDirection = Math.sign(index - safeActiveIndex);
    const depthDistance = Math.abs(index - safeActiveIndex);
    const depthFactor = depthDirection < 0 ? 0.07 : 0.09;
    const depthStackCompensation = depthDirection < 0 ? 0.02 : 0.029;
    const depthOffset =
      card.offsetHeight *
      (depthDistance * depthFactor + depthDistance * Math.max(0, depthDistance - 1) * depthStackCompensation);

    card.classList.toggle("is-active", index === safeActiveIndex);
    card.classList.toggle("is-before", index < safeActiveIndex);
    card.classList.toggle("is-after", index > safeActiveIndex);
    card.style.setProperty("--work-depth-offset", `${depthOffset}px`);
  });

  updateWorkMeta(section, activeCard);

  if (state) {
    state.renderedActiveIndex = safeActiveIndex;
  }

  if (shouldAnimateMeta) {
    clearTimeout(state?.metaTimer);
    section.classList.remove("is-updating");
    requestAnimationFrame(() => {
      section.classList.add("is-updating");
    });

    const metaTimer = window.setTimeout(() => {
      section.classList.remove("is-updating");
      if (state) state.metaTimer = 0;
    }, workMetaMotionMs);

    if (state) state.metaTimer = metaTimer;
  }
}

function setWorkActive(section, nextIndex, { smooth = true } = {}) {
  const carousel = section.querySelector("[data-work-carousel]");
  const state = workCarouselState.get(section);
  if (!carousel || !state) return;

  const activeIndex = clampWorkIndex(section, nextIndex);
  const top = getWorkSnapTop(section, activeIndex);

  state.activeIndex = activeIndex;
  state.isSnapping = smooth;
  window.clearTimeout(state.snapTimer);
  window.clearTimeout(state.snapEndTimer);
  carousel.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  updateWorkSection(section, activeIndex);

  if (smooth) {
    state.snapEndTimer = window.setTimeout(() => {
      state.isSnapping = false;
    }, workSnapMotionMs);
  }
}

function snapWorkToNearest(section, { smooth = true } = {}) {
  const carousel = section.querySelector("[data-work-carousel]");
  const state = workCarouselState.get(section);
  if (!carousel || !state) return;

  const activeIndex = clampWorkIndex(section, getWorkActiveIndex(section));
  const targetTop = getWorkSnapTop(section, activeIndex);

  state.activeIndex = activeIndex;
  updateWorkSection(section, activeIndex);

  if (Math.abs(carousel.scrollTop - targetTop) <= 1) return;

  state.isSnapping = true;
  carousel.scrollTo({ top: targetTop, behavior: smooth ? "smooth" : "auto" });
  window.clearTimeout(state.snapEndTimer);
  state.snapEndTimer = window.setTimeout(() => {
    state.isSnapping = false;
  }, workSnapMotionMs);
}

function scheduleWorkSnap(section) {
  const state = workCarouselState.get(section);
  if (!state || state.isDragging || state.isSnapping) return;

  window.clearTimeout(state.snapTimer);
  state.snapTimer = window.setTimeout(() => {
    snapWorkToNearest(section);
  }, workSnapDelayMs);
}

function startWorkDrag(section, event) {
  const carousel = section.querySelector("[data-work-carousel]");
  const state = workCarouselState.get(section);
  if (!carousel || !state || event.button !== 0) return;

  state.isDragging = true;
  state.hasDragged = false;
  state.dragStartY = event.clientY;
  state.dragStartScrollTop = carousel.scrollTop;
  window.clearTimeout(state.snapTimer);
  carousel.classList.add("is-dragging");
  carousel.setPointerCapture?.(event.pointerId);
}

function moveWorkDrag(section, event) {
  const carousel = section.querySelector("[data-work-carousel]");
  const state = workCarouselState.get(section);
  if (!carousel || !state?.isDragging) return;

  const deltaY = state.dragStartY - event.clientY;

  if (Math.abs(deltaY) > 3) {
    state.hasDragged = true;
  }

  carousel.scrollTop = state.dragStartScrollTop + deltaY;
  event.preventDefault();
}

function endWorkDrag(section, event) {
  const carousel = section.querySelector("[data-work-carousel]");
  const state = workCarouselState.get(section);
  if (!carousel || !state?.isDragging) return;

  state.isDragging = false;
  carousel.classList.remove("is-dragging");
  carousel.releasePointerCapture?.(event.pointerId);

  if (state.hasDragged) {
    state.suppressClick = true;
    window.setTimeout(() => {
      state.suppressClick = false;
    }, 120);
  }

  snapWorkToNearest(section);
}

function initWorkSections() {
  if (!workSections.length) return;

  for (const section of workSections) {
    const cards = getWorkCards(section);
    const carousel = section.querySelector("[data-work-carousel]");
    const state = { activeIndex: 0, scrollFrame: 0, snapTimer: 0, snapEndTimer: 0, isDragging: false };

    workCarouselState.set(section, state);
    updateWorkSection(section, 0, { animate: false });

    cards.forEach((card, index) => {
      card.addEventListener("click", () => {
        setWorkActive(section, index);
      });
    });

    carousel?.addEventListener(
      "click",
      (event) => {
        if (!state.suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
      },
      true,
    );

    carousel?.addEventListener("pointerdown", (event) => startWorkDrag(section, event));
    carousel?.addEventListener("pointermove", (event) => moveWorkDrag(section, event));
    carousel?.addEventListener("pointerup", (event) => endWorkDrag(section, event));
    carousel?.addEventListener("pointercancel", (event) => endWorkDrag(section, event));
    carousel?.addEventListener("lostpointercapture", (event) => endWorkDrag(section, event));

    carousel?.addEventListener("scroll", () => {
      if (state.scrollFrame) return;

      state.scrollFrame = requestAnimationFrame(() => {
        const activeIndex = clampWorkIndex(section, getWorkActiveIndex(section));

        if (activeIndex !== state.activeIndex) {
          state.activeIndex = activeIndex;
          updateWorkSection(section, activeIndex);
        }

        scheduleWorkSnap(section);
        state.scrollFrame = 0;
      });
    });
  }
}

initWorkSections();

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function pickFooterArtifactSize(artifactNumber) {
  const scale = Math.min(2, Math.max(0.72, getDisplayScale()));
  const minimum = (window.innerWidth <= 760 ? 112 : 160) * scale;
  const maximum = Math.max(minimum, 224 * scale);
  const viewportLimit = Math.min(footerScreen.clientWidth, footerScreen.clientHeight) * 0.55;
  const coverage = footerArtifactCoverage.get(artifactNumber) || 1;
  const visibleMinimum = (window.innerWidth <= 760 ? 112 : 128) * scale;
  return Math.min(Math.max(randomBetween(minimum, maximum), visibleMinimum / coverage), viewportLimit);
}

function pickFooterArtifactNumber() {
  const visibleArtifacts = Array.from(footerArtifactsLayer?.querySelectorAll("img") || [])
    .map((image) => Number(image.getAttribute("src")?.match(/artifact-(\d+)/)?.[1]))
    .filter(Boolean)
    .slice(-footerArtifactRepeatGap);
  const blockedArtifacts = new Set([...recentFooterArtifacts, ...visibleArtifacts]);
  const allowedArtifacts = [];

  for (let index = 1; index <= footerArtifactCount; index += 1) {
    const preloadedImage = footerArtifactImages.get(index);

    if (!blockedArtifacts.has(index) && preloadedImage?.complete && preloadedImage.naturalWidth > 0) {
      allowedArtifacts.push(index);
    }
  }

  if (!allowedArtifacts.length) return null;

  const pool = allowedArtifacts;
  const artifactNumber = pool[Math.floor(Math.random() * pool.length)];

  recentFooterArtifacts.push(artifactNumber);
  while (recentFooterArtifacts.length > footerArtifactRepeatGap) {
    recentFooterArtifacts.shift();
  }

  return artifactNumber;
}

function getFooterArtifactSafeZone(footerRect) {
  if (!footerMessage) return null;

  const messageRect = footerMessage.getBoundingClientRect();
  const horizontalPadding = messageRect.width * 0.1;
  const verticalPadding = messageRect.height * 0.1;

  return {
    left: messageRect.left - footerRect.left - horizontalPadding,
    right: messageRect.right - footerRect.left + horizontalPadding,
    top: messageRect.top - footerRect.top - verticalPadding,
    bottom: messageRect.bottom - footerRect.top + verticalPadding,
  };
}

function rectanglesOverlap(first, second) {
  return first.left < second.right && first.right > second.left && first.top < second.bottom && first.bottom > second.top;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getFooterArtifactBounds(x, y, size, driftX = 0, driftY = 0) {
  const popOverflow = ((footerArtifactPopScale - 1) * size) / 2;

  return {
    left: Math.min(x, x + driftX) - popOverflow,
    right: Math.max(x + size, x + driftX + size) + popOverflow,
    top: Math.min(y, y + driftY) - popOverflow,
    bottom: Math.max(y + size, y + driftY + size) + popOverflow,
  };
}

function pickFooterArtifactPosition(event, footerRect, size) {
  const safeZone = getFooterArtifactSafeZone(footerRect);
  const baseX = event.clientX - footerRect.left - size / 2;
  const baseY = event.clientY - footerRect.top - size / 2;
  const minX = -size * 0.58;
  const maxX = footerRect.width - size * 0.42;
  const minY = -size * 0.58;
  const maxY = footerRect.height - size * 0.42;

  for (let attempt = 0; attempt < 24; attempt += 1) {
    const spread = attempt < 10 ? 1 : 2.3;
    const x = clamp(baseX + randomBetween(-220 * spread, 220 * spread), minX, maxX);
    const y = clamp(baseY + randomBetween(-180 * spread, 180 * spread), minY, maxY);
    const driftX = randomBetween(-42, 42);
    const driftY = randomBetween(-50, 34);
    const bounds = getFooterArtifactBounds(x, y, size, driftX, driftY);

    if (!safeZone || !rectanglesOverlap(bounds, safeZone)) {
      return { x, y, driftX, driftY };
    }
  }

  if (safeZone) {
    const verticalCandidates = [
      { x: clamp(baseX, minX, maxX), y: safeZone.top - size - 24 },
      { x: clamp(baseX, minX, maxX), y: safeZone.bottom + 24 },
    ].filter((position) => position.y >= minY && position.y <= maxY);
    const horizontalCandidates = [
      { x: safeZone.left - size - 24, y: clamp(baseY, minY, maxY) },
      { x: safeZone.right + 24, y: clamp(baseY, minY, maxY) },
    ].filter((position) => position.x >= minX && position.x <= maxX);
    const candidates = [...verticalCandidates, ...horizontalCandidates];

    if (candidates.length) {
      candidates.sort((first, second) => {
        const firstDistance = Math.hypot(first.x - baseX, first.y - baseY);
        const secondDistance = Math.hypot(second.x - baseX, second.y - baseY);
        return firstDistance - secondDistance;
      });

      for (const candidate of candidates) {
        const driftX = randomBetween(-42, 42);
        const driftY = randomBetween(-50, 34);
        const bounds = getFooterArtifactBounds(candidate.x, candidate.y, size, driftX, driftY);

        if (!rectanglesOverlap(bounds, safeZone)) {
          return { ...candidate, driftX, driftY };
        }
      }
    }
  }

  return null;
}

function createFooterArtifact(event) {
  if (!footerScreen || !footerArtifactsLayer) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const now = Date.now();
  if (now - lastFooterArtifactAt < footerArtifactIntervalMs) return;
  lastFooterArtifactAt = now;

  const artifactNumber = pickFooterArtifactNumber();
  if (!artifactNumber) return;
  const rect = footerScreen.getBoundingClientRect();
  const size = pickFooterArtifactSize(artifactNumber);
  const position = pickFooterArtifactPosition(event, rect, size);
  if (!position) return;

  const { x, y, driftX, driftY } = position;

  const duration = Math.round(randomBetween(1450, 2300));
  const rotation = randomBetween(-13, 13);

  const artifact = document.createElement("figure");
  artifact.className = "footer-artifact";
  artifact.style.setProperty("--artifact-size", `${size}px`);
  artifact.style.setProperty("--artifact-x", `${x}px`);
  artifact.style.setProperty("--artifact-y", `${y}px`);
  artifact.style.setProperty("--artifact-drift-x", `${driftX}px`);
  artifact.style.setProperty("--artifact-drift-y", `${driftY}px`);
  artifact.style.setProperty("--artifact-rotate", `${rotation}deg`);
  artifact.style.setProperty("--artifact-duration", `${duration}ms`);
  artifact.style.zIndex = String((footerArtifactIndex % 5) + 1);

  const image = document.createElement("img");
  // Берём уже прогретый и проверенный на загрузку источник (webp либо png-фолбэк).
  image.src =
    footerArtifactImages.get(artifactNumber)?.getAttribute("src") ||
    getFooterArtifactSrc(artifactNumber);
  image.alt = "";
  image.decoding = "async";
  image.draggable = false;

  artifact.append(image);
  footerArtifactsLayer.append(artifact);
  footerArtifactIndex += 1;

  while (footerArtifactsLayer.children.length > footerArtifactMaxActive) {
    footerArtifactsLayer.firstElementChild.remove();
  }

  window.setTimeout(() => {
    artifact.remove();
  }, duration + 120);
}

if (footerScreen && footerArtifactsLayer) {
  // footerScreen.addEventListener("pointermove", createFooterArtifact); // image trail is off for now
}

// Hero logo marquee width follows the nav pill
(() => {
  const marquee = document.querySelector(".logo-marquee");
  const pill = document.querySelector(".nav-pill");
  if (!marquee || !pill) return;
  const sync = () => {
    const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--display-scale")) || 1;
    marquee.style.setProperty("--marquee-w", `${Math.round(pill.offsetWidth / scale)}px`);
  };
  sync();
  window.addEventListener("resize", sync);
  if ("ResizeObserver" in window) new ResizeObserver(sync).observe(pill);
})();

// Accent button (.cv-button): dark pill inside a liquid-metal ring (Figma 2:69).
// The ring is a WebGL "metallic paint" that flows slowly; on hover it speeds up, follows the cursor
// with a bright hotspot and ripples on click. Letters swap with a soft blur on hover.
(() => {
  const buttons = [...document.querySelectorAll(".cv-button")];
  if (!buttons.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const splitText = (core, b) => {
    let len = 0;
    for (const n of [...core.childNodes]) {
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      const t = n.textContent.trim();
      const sp = document.createElement("span");
      sp.className = "btn__t";
      if (!b.getAttribute("aria-label")) sp.setAttribute("aria-label", t);
      [...t].forEach((ch, k) => {
        const c = document.createElement("span");
        c.className = "btn__c";
        c.setAttribute("aria-hidden", "true");
        c.textContent = ch === " " ? "\u00a0" : ch;
        c.style.setProperty("--k", `${k * 15}ms`);
        sp.append(c);
      });
      len += t.length;
      n.replaceWith(sp);
    }
    if (len) b.style.setProperty("--tb", `${len * 15 + 120}ms`);
  };

  // Wrap the label into the dark core; runs again when the language switch rewrites the button text.
  const build = (b) => {
    const loose = [...b.childNodes].filter((n) => n !== b._chrome && n !== b._core && !(n.nodeType === 3 && !n.textContent.trim()));
    if (!loose.length && b._core && b.contains(b._core)) return;
    if (!b._core) {
      b._core = document.createElement("span");
      b._core.className = "cv-button__core";
    }
    if (loose.length) {
      b._core.replaceChildren(...loose);
    }
    for (const n of [...b.childNodes]) if (n.nodeType === 3) n.remove();
    if (!b.contains(b._core)) b.append(b._core);
    if (b._chrome && b.firstChild !== b._chrome) b.prepend(b._chrome);
    splitText(b._core, b);
  };

  // The letter swap always runs to its end, then the button is ready again. The end is timed from the
  // label length (0.9 s + 15 ms per letter), so hover transitions on the button can never keep it "busy".
  const play = (b) => {
    if (reduce || b._animTimer) return;
    b.classList.remove("is-anim");
    void b.offsetWidth;
    b.classList.add("is-anim");
    const letters = b.querySelectorAll(".btn__c").length;
    b._animTimer = setTimeout(() => {
      b.classList.remove("is-anim");
      b._animTimer = 0;
    }, 900 + letters * 15 + 60);
  };

  const FS = `precision highp float;
uniform vec2 uRes;uniform float uTime,uHover,uClick,uSeed,uAng;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){return n(p)*.6+n(p*2.1+3.1)*.3+n(p*4.3+7.7)*.1;}
const float TAU=6.2831853;
void main(){
  vec2 p=gl_FragCoord.xy;vec2 R=uRes;
  vec2 c=p-R*.5;
  float s=atan(c.y*R.x/R.y,c.x)/TAU+.5;
  float sm=uAng;
  float ds=abs(fract(s-sm+.5)-.5);
  float y=p.y/R.y;
  float t=uTime+uSeed;
  float w=fbm(vec2(s*4.+t*.8,t*.45))*.55;
  float v=s*2.+t+w+y*.3;
  v+=uHover*.21*exp(-ds*ds*45.);
  float r=uClick*.55;
  v+=.12*sin((ds-r)*70.)*exp(-uClick*2.2)*exp(-abs(ds-r)*14.);
  float b=smoothstep(.0,1.,.5+.5*cos(TAU*v));
  vec3 col=mix(vec3(.20,.21,.23),vec3(.93,.94,.95),b);
  col+=.55*pow(.5+.5*cos(TAU*(v*2.+.27)),22.);
  col*=.78+.32*y;
  col+=.045*vec3(cos(TAU*v),cos(TAU*v+2.1),cos(TAU*v+4.2));
  col+=uHover*.48*exp(-ds*ds*120.)*(.6+.4*y);
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;
  const glc = document.createElement("canvas");
  const gl = glc.getContext("webgl", { premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: true });

  const items = [];
  buttons.forEach((b, i) => {
    if (gl) {
      const c = document.createElement("canvas");
      c.className = "btn-chrome";
      c.setAttribute("aria-hidden", "true");
      b._chrome = c;
      b.prepend(c);
    }
    build(b);
    new MutationObserver(() => build(b)).observe(b, { childList: true });
    if (!gl) return;
    const it = { el: b, c: b._chrome, x: b._chrome.getContext("2d"), seed: i * 3.1, hover: 0, th: 0,
      ang: 0.25, tang: 0.25, click: 99, vis: true, phase: 0 };
    b.addEventListener("pointerenter", () => { it.th = 1; kick(); });
    // The hotspot follows the cursor as an angle around the ring; it keeps its place when the cursor
    // leaves, and ignores the very centre, where the angle would swing.
    const aim = (e) => {
      const r = b.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const dy = r.top + r.height / 2 - e.clientY;
      b.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      if (Math.hypot(dx, dy * (r.width / r.height)) < 8) return;
      it.tang = Math.atan2(dy * (r.width / r.height), dx) / (Math.PI * 2) + 0.5;
    };
    b.addEventListener("pointerleave", () => { it.th = 0; kick(); });
    b.addEventListener("pointermove", aim);
    b.addEventListener("pointerdown", (e) => {
      aim(e);
      it.ang = it.tang;
      it.click = 0;
      kick();
    });
    items.push(it);
  });
  if (!gl || !items.length) return;

  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  const un = (k) => U[k] || (U[k] = gl.getUniformLocation(prog, k));

  const draw = (it, t) => {
    const sc = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(1, Math.round(it.el.offsetWidth * sc));
    const H = Math.max(1, Math.round(it.el.offsetHeight * sc));
    if (it.c.width !== W || it.c.height !== H) { it.c.width = W; it.c.height = H; }
    if (glc.width !== W || glc.height !== H) { glc.width = W; glc.height = H; }
    gl.viewport(0, 0, W, H);
    gl.uniform2f(un("uRes"), W, H);
    gl.uniform1f(un("uAng"), it.ang);
    gl.uniform1f(un("uTime"), t);
    gl.uniform1f(un("uHover"), it.hover);
    gl.uniform1f(un("uClick"), it.click);
    gl.uniform1f(un("uSeed"), it.seed);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    it.x.clearRect(0, 0, W, H);
    it.x.drawImage(glc, 0, 0);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const it = items.find((x) => x.el === e.target);
      if (it) { it.vis = e.isIntersecting; if (it.vis) kick(); }
    }), { rootMargin: "100px 0px" });
    items.forEach((it) => io.observe(it.el));
  }

  let running = false;
  let prev = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.1, (now - prev) / 1000);
    prev = now;
    let any = false;
    // Frame-rate independent easing: hover fades in/out over ~0.9 s, the hotspot trails the cursor.
    const kh = 1 - Math.exp(-dt / 0.9);
    const km = 1 - Math.exp(-dt / 0.55);
    for (const it of items) {
      it.hover += (it.th - it.hover) * kh;
      const da = ((it.tang - it.ang + 1.5) % 1) - 0.5;
      it.ang = (it.ang + da * km + 1) % 1;
      // Phase accumulates, so a faster flow on hover never jumps the pattern.
      if (!reduce) it.phase += dt * (0.022 + 0.075 * it.hover);
      if (it.click < 5) it.click += dt * 0.6;
      const settling = Math.abs(it.th - it.hover) > 0.002 || Math.abs(((it.tang - it.ang + 1.5) % 1) - 0.5) > 0.001 || it.click < 1.5;
      if (it.vis && it.el.offsetParent !== null) {
        draw(it, it.phase);
        // With reduced motion the metal stands still, but hover still fades in and out to the end.
        if (!reduce || settling) any = true;
      }
    }
    if (any && !document.hidden) requestAnimationFrame(loop);
    else running = false;
  };
  function kick() {
    if (running) return;
    running = true;
    prev = performance.now();
    requestAnimationFrame(loop);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  kick();
})();

// Preloader (Figma 3:70): avatar → the icon row → the red logo, which flies into the
// logo pill in the top-left corner while the site fades in. Once per session.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("is-preloading")) return;
  const finish = () => {
    root.classList.remove("is-preloading");
    try { sessionStorage.setItem("preloader-done", "1"); } catch (error) { /* ignore */ }
  };
  const pill = document.querySelector(".logo-pill");
  if (!pill || !Element.prototype.animate) { finish(); return; }

  const base = new URL("./assets/", document.baseURI).href;
  // Final layout of the row (Figma frame "61"), x is the left edge from the screen centre.
  const ROW = [
    { src: "avatar-orbit-02.webp", x: -322, w: 44, h: 44, cls: "preloader-avatar" },
    { src: "avatar-orbit-01.webp", x: -268, w: 44, h: 44 },
    { src: "avatar-orbit-03.webp", x: -214, w: 44, h: 44 },
    { src: "avatar-orbit-04.webp", x: -162, w: 50, h: 50 },
    { src: "avatar-orbit-05.webp", x: -101, w: 50, h: 39 },
  ];
  const LOGO = 50;
  const LOGO_GAP = 10;

  const el = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };
  const wrap = el("div", "preloader");
  wrap.setAttribute("aria-hidden", "true");
  const bg = el("div", "preloader-bg");
  const stage = el("div", "preloader-stage");
  const row = el("div", "preloader-row");
  stage.append(row);
  wrap.append(bg, stage);

  const items = ROW.map((it) => {
    const img = el("img", `preloader-item ${it.cls || ""}`);
    img.src = base + it.src;
    img.alt = "";
    Object.assign(img.style, { left: `${it.x}px`, top: `${-it.h / 2}px`, width: `${it.w}px`, height: `${it.h}px`, opacity: 0 });
    row.append(img);
    return img;
  });


  const logo = el("div", "preloader-logo");
  const lbg = el("img", "pl-logo-bg"); lbg.src = base + "logo-badge-black.svg"; lbg.alt = "";
  const lmark = el("img", "pl-logo-mark"); lmark.src = base + "logo-mark.svg"; lmark.alt = "";
  logo.append(lbg, lmark);
  logo.style.opacity = 0;
  wrap.append(logo);

  document.body.append(wrap);
  root.classList.remove("is-preloading");

  const imgs = [...items, lbg, lmark];
  const ready = Promise.race([
    Promise.all([
      ...imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null)),
    ]),
    new Promise((r) => setTimeout(r, 700)),
  ]);

  ready.then(() => {
    const vw = window.innerWidth;
    const s = Math.min(1, (vw - 32) / 690);
    stage.style.setProperty("--pl-scale", s.toFixed(4));
    const last = ROW[ROW.length - 1];
    const LOGO_X = last.x + last.w + LOGO_GAP;
    const rowLeft = ROW[0].x, rowRight = LOGO_X + LOGO;
    const offset = -(rowLeft + rowRight) / 2;
    stage.style.marginLeft = `${offset * s}px`;

    // The logo starts inside the row, as its last link.
    wrap.removeChild(logo);
    Object.assign(logo.style, { position: "absolute", left: `${LOGO_X}px`, top: `${-LOGO / 2}px`, width: `${LOGO}px`, height: `${LOGO}px`, transformOrigin: "50% 50%" });
    row.append(logo);

    const E_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
    const E_IO = "cubic-bezier(0.65, 0, 0.35, 1)";
    const anim = (node, frames, delay, duration, easing = E_OUT, fill = "both") =>
      node.animate(frames, { delay, duration, easing, fill });

    // One chain: every link appears right after the previous one, and the row glides
    // so that whatever is already visible stays centred.
    const steps = []; // [time, right edge of the visible row]

    // Icons: one Dock-like wave — each grows from small past its size and settles,
    // the next starts while the previous is still growing.
    const dock = (node, at, peak = 1.38) => anim(node, [
      { opacity: 0, filter: "blur(6px)", transform: "scale(0.2)" },
      { opacity: 1, filter: "blur(0px)", transform: `scale(${peak})`, offset: 0.5, easing: "cubic-bezier(0.33, 0, 0.2, 1)" },
      { opacity: 1, filter: "blur(0px)", transform: "scale(1)" },
    ], at, 760, "cubic-bezier(0.3, 0.7, 0.4, 1)");
    let t = 0;
    items.forEach((img, i) => {
      img.style.transformOrigin = "50% 70%";
      dock(img, t, 1.25 + i * 0.05);
      steps.push([t, ROW[i].x + ROW[i].w]);
      t += 95;
    });
    t += 20;
    dock(logo, t, 1.3);
    steps.push([t, rowRight]);
    const LOGO_IN = t;

    // Row glide: a critically damped follow of the centring target, baked into keyframes.
    const target = (ms) => { let r = steps[0][1]; for (const [st, v] of steps) if (ms >= st) r = v; return -(offset + (rowLeft + r) / 2); };
    const GLIDE = LOGO_IN + 900;
    const w = 7.5, dt = 1 / 120;
    let x = target(0), v = 0;
    const frames = [];
    for (let ms = 0, k = 0; ms <= GLIDE; ms += dt * 1000, k++) {
      if (k % 4 === 0) frames.push({ transform: `translateX(${x.toFixed(2)}px)`, offset: ms / GLIDE });
      v += (w * w * (target(ms) - x) - 2 * w * v) * dt;
      x += v * dt;
    }
    frames.push({ transform: "translateX(0px)", offset: 1 });
    frames.forEach((f, i) => { if (i && f.offset <= frames[i - 1].offset) f.offset = Math.min(1, frames[i - 1].offset + 1e-6); });
    frames[frames.length - 1].offset = 1;
    anim(row, frames, 0, GLIDE, "linear");

    // Everything but the logo dissolves left to right.
    const OUT = GLIDE - 100;
    const fadeOut = [{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(8px)" }];
    items.forEach((n, i) => anim(n, fadeOut, OUT + i * 60, 420, "ease-in", "forwards"));

    // Then only the logo travels into the pill, and the site appears under it.
    const FLY = OUT + 5 * 60 + 380;
    const FLY_D = 760;
    setTimeout(() => {
      const a = logo.getBoundingClientRect();
      logo.getAnimations().forEach((x) => x.cancel());
      Object.assign(logo.style, { position: "", left: "", top: "", transformOrigin: "", opacity: 1, transform: `translate(${a.left}px, ${a.top}px) scale(${a.width / LOGO})` });
      wrap.append(logo);
      const r = pill.getBoundingClientRect();
      anim(logo, [
        { transform: `translate(${a.left}px, ${a.top}px) scale(${a.width / LOGO})` },
        { transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / LOGO})` },
      ], 0, FLY_D, E_IO);
      anim(bg, [{ opacity: 1 }, { opacity: 0 }], 160, FLY_D - 160, "ease-out", "forwards");
      anim(pill, [{ opacity: 0 }, { opacity: 1 }], FLY_D - 80, 220, "ease-out");
      const last = anim(logo, [{ opacity: 1 }, { opacity: 0 }], FLY_D - 40, 200, "ease-out", "forwards");
      const done = () => { wrap.remove(); pill.getAnimations().forEach((x) => x.cancel()); finish(); };
      last.finished.then(done, done);
    }, FLY);
    // Keep the real pill hidden while the logo is on its way.
    anim(pill, [{ opacity: 0 }, { opacity: 0 }], 0, FLY + FLY_D - 80, "linear");
  });
})();

// Bottom bar: near the footer the location and clock give way to social links; the speaker stays.
(() => {
  const meta = document.querySelector(".meta");
  const footer = document.querySelector(".footer-screen");
  if (!meta || !footer) return;
  const SOCIALS = [
    ["Email", "mailto:tamirlanazisov55@gmail.com"],
    ["Telegram", "https://t.me/p1ca_at"],
    ["LinkedIn", "https://www.linkedin.com/in/tamirlan-azisov"],
    ["Behance", "https://www.behance.net/tamirlanaz4ceb"],
  ];
  const info = document.createElement("span");
  info.className = "meta-info";
  [...meta.childNodes].filter((node) => !(node.nodeType === 1 && node.classList.contains("sound-toggle"))).forEach((node) => info.append(node));
  const social = document.createElement("span");
  social.className = "meta-social";
  social.setAttribute("aria-hidden", "true");
  SOCIALS.forEach(([label, href], index) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (!href.startsWith("mailto:")) link.target = "_blank";
    link.rel = "noopener";
    link.tabIndex = -1;
    link.style.setProperty("--i", index);
    social.append(link);
  });
  const swap = document.createElement("span");
  swap.className = "meta-swap";
  swap.append(info, social);
  meta.prepend(swap);
  const set = (on) => {
    meta.classList.toggle("is-social", on);
    social.setAttribute("aria-hidden", on ? "false" : "true");
    info.setAttribute("aria-hidden", on ? "true" : "false");
    social.querySelectorAll("a").forEach((link) => { link.tabIndex = on ? 0 : -1; });
  };
  if (!("IntersectionObserver" in window)) return;
  new IntersectionObserver((entries) => entries.forEach((entry) => set(entry.isIntersecting)), { threshold: 0.35 }).observe(footer);
})();
