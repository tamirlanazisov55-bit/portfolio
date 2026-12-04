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

  function bufferFor(name) {
    if (!context) return null;
    if (!buffers.has(name)) {
      buffers.set(name, request(name).then(data => data ? context.decodeAudioData(data.slice(0)) : null).catch(() => null));
    }
    return buffers.get(name);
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
      const buffer = await bufferFor(name);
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
  window.addEventListener('pagehide', () => { cancelPortraitSounds(); for (const voice of active) { try { voice.stop(); } catch {} } });
  function interactionSound(button, afterAction = false) {
    if (button.matches('.language-option')) return 'select';
    if (button.matches('.case-control, .case-slider-btn, .case-lightbox-btn, .film-player-prev, .film-player-next')) return 'swipe';
    if (button.matches('.case-close')) return 'transition_down';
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
  let portraitGeneration = 0;
  let portraitFrame = 0;
  function cancelPortraitSounds() {
    portraitGeneration += 1;
    if (portraitFrame) cancelAnimationFrame(portraitFrame);
    portraitFrame = 0;
  }
  if (portrait) {
    const sounds = ['tap_01', 'tap_02', 'tap_03', 'tap_04', 'tap_05', 'type_01'];
    const items = [...portrait.querySelectorAll('.orbit-item')].sort((a, b) =>
      Number(getComputedStyle(a).getPropertyValue('--orbit-index')) - Number(getComputedStyle(b).getPropertyValue('--orbit-index')));
    const orbit = portrait.querySelector('.avatar-orbit');
    const visibleOpacity = 0.5;
    const playedItems = new Set();
    const opacityOf = element => Number(getComputedStyle(element).opacity);
    portrait.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      cancelPortraitSounds();
      if (!enabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const generation = portraitGeneration;
      const relevant = () => generation === portraitGeneration && portrait.matches(':hover');
      sounds.forEach(bufferFor);
      // Rearm only after an image has actually disappeared, not on every pointer entry.
      const initialGroupOpacity = opacityOf(orbit);
      for (const item of items) {
        const opacity = opacityOf(item) * initialGroupOpacity;
        if (opacity <= 0.02) playedItems.delete(item);
        else if (opacity >= visibleOpacity) playedItems.add(item);
      }
      const followReveal = () => {
        portraitFrame = 0;
        if (!enabled || !relevant()) return;
        const groupOpacity = opacityOf(orbit);
        items.forEach((item, index) => {
          if (playedItems.has(item) || opacityOf(item) * groupOpacity < visibleOpacity) return;
          playedItems.add(item);
          // Both the image and its parent fade in: sound when the image is visible,
          // once per reveal, rather than at an invisible transition start.
          play(sounds[index], 0.055, false, relevant);
        });
        if (playedItems.size < items.length) portraitFrame = requestAnimationFrame(followReveal);
      };
      portraitFrame = requestAnimationFrame(followReveal);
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
