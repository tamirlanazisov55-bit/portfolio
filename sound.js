// SND01 “sine” — Yasuhiro Tsuchiya / SND (snd.dev). See assets/sounds/sine/README.md.
(() => {
  const storageKey = 'portfolio-sound-enabled';
  const files = ['button', 'select', 'tap_01', 'tap_02', 'tap_03', 'tap_04', 'tap_05', 'type_01', 'swipe', 'transition_up', 'transition_down', 'toggle_on', 'toggle_off'];
  let enabled = true;
  try { enabled = localStorage.getItem(storageKey) !== 'false'; } catch {}
  let context;
  let lastHover = -Infinity;
  const active = new Set();
  const buffers = new Map();
  const requests = new Map();
  const base = new URL('./assets/sounds/sine/', document.baseURI);
  const request = name => {
    if (!requests.has(name)) {
      requests.set(name, fetch(new URL(`${name}.wav`, base))
        .then(response => { if (!response.ok) throw new Error('Sound unavailable'); return response.arrayBuffer(); })
        .catch(() => null));
    }
    return requests.get(name);
  };
  if (enabled) files.forEach(request);

  function unlock() {
    if (!enabled) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    try {
      if (!context) {
        context = new AudioContext();
        context.addEventListener('statechange', updateButtons);
      }
      if (context.state !== 'running') context.resume().catch(() => {});
    } catch { /* Leave the visual interface usable without an audio device. */ }
  }

  async function play(name, volume = 0.22, activation = false, stillRelevant = () => true) {
    if (!enabled || !stillRelevant()) return;
    unlock();
    if (!context) return;
    try {
      // Do not queue silent hovers to replay in a burst after a later gesture.
      if (context.state !== 'running') {
        if (!activation) return;
        await Promise.race([context.resume(), new Promise(resolve => setTimeout(resolve, 500))]);
      }
      if (!enabled || context.state !== 'running' || !stillRelevant()) return;
      if (!buffers.has(name)) {
        buffers.set(name, request(name).then(data => data ? context.decodeAudioData(data.slice(0)) : null).catch(() => null));
      }
      const buffer = await buffers.get(name);
      if (!buffer || !enabled || context.state !== 'running' || !stillRelevant()) return;
      const voice = context.createBufferSource();
      const gain = context.createGain();
      voice.buffer = buffer;
      gain.gain.value = volume;
      voice.connect(gain).connect(context.destination);
      active.add(voice);
      voice.onended = () => { active.delete(voice); voice.disconnect(); gain.disconnect(); };
      voice.start();
    } catch { /* Audio is optional when unavailable or blocked by the browser. */ }
  }

  function updateButtons() {
    const english = document.documentElement.lang === 'en';
    const ready = enabled && context?.state === 'running';
    const label = ready ? (english ? 'Turn sound off' : 'Выключить звук') : (english ? 'Turn sound on' : 'Включить звук');
    document.querySelectorAll('.sound-toggle').forEach(button => {
      button.innerHTML = window.portfolioIcon?.(enabled ? 'speaker_2' : 'speaker_off') || '';
      button.dataset.soundState = !enabled ? 'muted' : ready ? 'ready' : 'blocked';
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', label);
      button.title = label;
    });
  }

  function setEnabled(value, persist = true) {
    enabled = value;
    if (persist) { try { localStorage.setItem(storageKey, String(enabled)); } catch {} }
    if (!enabled) {
      cancelPortraitSounds();
      for (const voice of active) { try { voice.stop(); } catch {} }
    }
    updateButtons();
  }

  document.querySelectorAll('.meta').forEach(meta => {
    const button = document.createElement('button');
    button.className = 'sound-toggle';
    button.type = 'button';
    button.addEventListener('click', event => {
      event.stopPropagation();
      // When autoplay is blocked, the first speaker click activates sound.
      if (enabled && context?.state !== 'running') {
        play('toggle_on', 0.22, true);
      } else {
        setEnabled(!enabled);
        if (enabled) play('toggle_on', 0.22, true);
      }
    });
    meta.append(button);
  });
  updateButtons();
  new MutationObserver(updateButtons).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('pageshow', () => {
    try { setEnabled(localStorage.getItem(storageKey) !== 'false', false); } catch {}
    unlock();
  });
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) setEnabled(event.key === null || event.newValue !== 'false', false);
  });
  window.addEventListener('pagehide', () => { for (const voice of active) { try { voice.stop(); } catch {} } });
  function interactionSound(button, afterAction = false) {
    if (button.matches('.language-option')) return 'select';
    if (button.matches('.case-control, .case-slider-btn, .case-lightbox-btn, .film-player-prev, .film-player-next')) return 'swipe';
    if (button.matches('.case-close, .film-player-close')) return 'transition_down';
    if (button.matches('.case-grid-item, .case-film-tile')) return 'transition_up';
    if (button.matches('.menu-toggle')) {
      const open = button.getAttribute('aria-expanded') === 'true';
      return (afterAction ? open : !open) ? 'toggle_on' : 'toggle_off';
    }
    return 'button';
  }
  document.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const button = event.target.closest('a, button');
    if (button?.matches('.sound-toggle')) return;
    unlock();
    if (button && !button.matches(':disabled, [aria-disabled="true"]')) play(interactionSound(button), 0.22, true);
  }, { capture: true, passive: true });
  document.addEventListener('keydown', event => {
    if (['Enter', ' '].includes(event.key) && !event.target.closest('.sound-toggle')) unlock();
    if (event.key === 'Escape' && document.querySelector('.case-lightbox.is-open, .film-player[open]')) play('transition_down', 0.22, true);
    if (['ArrowLeft', 'ArrowRight'].includes(event.key) && document.querySelector('.case-lightbox.is-open, .film-player[open]')) play('swipe', 0.22, true);
  }, { capture: true });

  // Pointer presses already play before navigation. Native keyboard clicks have detail=0.
  document.addEventListener('click', event => {
    if (event.detail !== 0) return;
    const button = event.target.closest('a, button');
    if (!button || button.matches(':disabled, .sound-toggle, [aria-disabled="true"]')) return;
    play(interactionSound(button, true), 0.22, true);
  });
  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const button = event.target.closest('.nav-pill a, .language-option:not(.is-active), .cv-button, .case-control, .case-close, .case-slider-btn:not(:disabled), .case-lightbox-btn, .film-player-button, .project-card, .sound-toggle');
    if (!button || button.contains(event.relatedTarget) || performance.now() - lastHover < 140) return;
    lastHover = performance.now();
    play('tap_01', 0.09, false, () => button.matches(':hover, :focus-visible'));
  });
  const portrait = document.querySelector('.portrait-stage');
  const portraitTimers = new Set();
  let portraitGeneration = 0;
  function cancelPortraitSounds() {
    portraitGeneration += 1;
    for (const timer of portraitTimers) clearTimeout(timer);
    portraitTimers.clear();
  }
  if (portrait) {
    portrait.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      cancelPortraitSounds();
      const generation = portraitGeneration;
      const relevant = () => generation === portraitGeneration && portrait.matches(':hover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const stagger = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--motion-avatar-stagger')) || 70;
      const sounds = ['tap_01', 'tap_02', 'tap_03', 'tap_04', 'tap_05', 'type_01'];
      for (const item of portrait.querySelectorAll('.orbit-item')) {
        const index = Number(getComputedStyle(item).getPropertyValue('--orbit-index')) || 0;
        const timer = setTimeout(() => {
          portraitTimers.delete(timer);
          play(sounds[index], 0.055, false, relevant);
        }, index * stagger + 40);
        portraitTimers.add(timer);
      }
    });
    portrait.addEventListener('pointerleave', cancelPortraitSounds);
  }
  const logo = document.querySelector('.logo-pill');
  logo?.addEventListener('pointerenter', unlock);
  logo?.addEventListener('animationend', event => {
    if (event.animationName !== 'logo-hover-wobble') return;
    play('select', 0.16, false, () => logo.matches(':hover, :focus-visible'));
  });
  // Autoplay may already be allowed after refresh or navigation on this origin.
  // Attempt it without requiring an artificial click; native policy remains respected.
  unlock();

})();
