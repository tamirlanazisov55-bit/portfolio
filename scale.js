/**
 * Масштаб интерфейса под размер экрана.
 *
 * Дизайн нарисован на «артборде» 1440×810, и все размеры на странице умножены на
 * --display-scale. Раньше коэффициент рос линейно с вьюпортом:
 *   1920×1080 → 1.33,  2560×1440 → 1.50
 * На 27" 2K это давало ровно то ощущение «я сам всё увеличил»: шрифты и навигация
 * становятся плакатными, хотя монитор и так большой.
 *
 * Теперь рост мягкий (степень GROWTH вместо линейного) и с потолком MAX_SCALE:
 *   1440×900 → 1.00   1920×1080 → 1.06   2048×1152 → 1.08   2560×1440 → 1.13
 *
 * Подобрать под свой монитор без передеплоя: tamirlan.space/?scale=1.15
 * Параметр принимает любое значение от 0.5 до 2.5 и побеждает расчёт.
 *
 * Крутить здесь:
 *   GROWTH   — 0 = интерфейс вообще не растёт, 1 = прежний линейный рост
 *   MAX_SCALE — потолок для 4K и больше
 */
(() => {
  const REF_WIDTH = 1440;
  const REF_HEIGHT = 810;
  const GROWTH = 0.22;
  const MAX_SCALE = 1.2;
  const MIN_SCALE = 1;

  const WIDE_MIN_WIDTH = 1920;
  const WIDE_MIN_HEIGHT = 1080;

  // Портретный блок в герое: смещение сверху и центрирование на широких экранах
  const HERO_TOP = 181;
  const WORK_CARD_WIDTH = 796;
  const WORK_CARD_HEIGHT = 450;
  const WORK_CARD_GAP = 10;

  function forcedScale() {
    const value = parseFloat(new URLSearchParams(window.location.search).get("scale"));
    if (Number.isFinite(value) && value >= 0.5 && value <= 2.5) return value;
    return null;
  }

  function compute() {
    const forced = forcedScale();
    if (forced !== null) return forced;

    const raw = Math.min(window.innerWidth / REF_WIDTH, window.innerHeight / REF_HEIGHT);
    // Ниже референса не уменьшаем: мелкие экраны должны получать ровно 1
    const eased = Math.pow(Math.max(raw, MIN_SCALE), GROWTH);
    return Math.min(eased, MAX_SCALE);
  }

  function isWideHeroViewport() {
    const screenWidth = window.screen?.width;
    const screenHeight = window.screen?.height;

    return Boolean(
      screenWidth &&
        screenHeight &&
        window.innerWidth > WIDE_MIN_WIDTH &&
        window.innerHeight > WIDE_MIN_HEIGHT &&
        screenWidth > WIDE_MIN_WIDTH &&
        screenHeight > WIDE_MIN_HEIGHT
    );
  }

  function apply() {
    const scale = compute();
    const isWide = isWideHeroViewport();
    const root = document.documentElement;

    root.style.setProperty("--display-scale", scale.toFixed(4));
    root.style.setProperty("--hero-top", isWide ? "50%" : `${HERO_TOP * scale}px`);
    root.style.setProperty("--hero-translate-y", isWide ? "-50%" : "0px");
    root.style.setProperty("--hero-transform-origin", isWide ? "center" : "top center");
    root.style.setProperty("--work-card-width-scaled", `${WORK_CARD_WIDTH * scale}px`);
    root.style.setProperty("--work-card-height-scaled", `${WORK_CARD_HEIGHT * scale}px`);
    root.style.setProperty("--work-card-gap-scaled", `${WORK_CARD_GAP * scale}px`);

    return scale;
  }

  window.portfolioScale = { compute, apply };

  // Ставим до первой отрисовки, чтобы не мигало «неправильным» размером
  apply();
})();

// Preloader: once per browser session the page starts covered in white, and script.js plays the
// intro (avatar → icon row → name → logo flying to the top-left corner). If anything fails, the
// cover lifts by itself after 5 s.
(() => {
  try {
    if (sessionStorage.getItem("preloader-done")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("is-preloading");
    setTimeout(() => document.documentElement.classList.remove("is-preloading"), 5000);
  } catch (error) { /* storage blocked: skip the intro */ }
})();
