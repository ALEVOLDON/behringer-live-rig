/* ============================================================
   BEHRINGER LIVE // RIG 26 — Interactivity, i18n & Live Groove
   ============================================================ */

const GEAR_BASE = [
  {
    id: 'bcr32',
    index: '01',
    role: 'control',
    model: 'BCR32',
    tags: ['Zaquencer 4×32', 'MIDI + CV/Gate', '32 Encoders'],
    links: [{ name: 'BCR32', url: 'https://www.behringer.com/en/products/0715-AAW' }],
  },
  {
    id: 'rd9',
    index: '02',
    role: 'rhythm',
    model: 'RD-9',
    tags: ['TR-909 DNA', '10 Indiv Outs', 'Wave Designer'],
    links: [
      { name: 'RD-9', url: 'https://www.behringer.com/en/products/0704-AAB' },
      { name: 'LM Drum', url: 'https://www.behringer.com/en/products/0704-AAC' },
    ],
  },
  {
    id: 'edge',
    index: '03',
    role: 'rhythm',
    model: 'Edge',
    tags: ['DFAM Style', 'Semi-Modular', '8-Step Seq'],
    links: [{ name: 'Edge', url: 'https://www.behringer.com/en/products/0718-ABM' }],
  },
  {
    id: 'spice',
    index: '04',
    role: 'rhythm',
    model: 'Spice',
    tags: ['Polyrhythms', 'Subharmonics', 'Patch Bay'],
    links: [{ name: 'Spice', url: 'https://www.behringer.com/en/products/0718-ACD' }],
  },
  {
    id: 'td3mo',
    index: '05',
    role: 'bass',
    model: 'TD-3-MO',
    tags: ['303 Modded', 'Sub Osc', 'Filter Drive'],
    links: [
      { name: 'TD-3-MO', url: 'https://www.behringer.com/en/products/0718-ABX' },
      { name: 'Grind', url: 'https://www.behringer.com/en/products/0718-ACI' },
    ],
  },
  {
    id: 'poly',
    index: '06',
    role: 'synth',
    model: 'Pro-800 / DeepMind 12D',
    tags: ['8 / 12 Voices', 'Desktop Analog', 'Chords & Pads'],
    links: [
      { name: 'Pro-800', url: 'https://www.behringer.com/en/products/0718-ABF' },
      { name: 'DeepMind 12D', url: 'https://www.behringer.com/en/products/0718-AAA' },
      { name: 'Wave', url: 'https://www.behringer.com/en/products/0722-ABD' },
    ],
  },
  {
    id: 'xr18',
    index: '07',
    role: 'control',
    model: 'X Air XR18',
    tags: ['18×18 USB', 'Sidechain DSP', '4 FX Engines'],
    links: [
      { name: 'X Air XR18', url: 'https://www.behringer.com/en/products/0605-AAD' },
      { name: 'FLOW 8', url: 'https://www.behringer.com/en/products/0603-AEW' },
      { name: 'WING Rack', url: 'https://www.behringer.com/en/products/0604-AAE' },
    ],
  },
];

/* ---------- State ---------- */
let currentLang = 'ru';
let currentFilter = 'all';
let activeDialogItemId = null;

try {
  const saved = localStorage.getItem('blive_lang');
  if (saved === 'ru' || saved === 'en') currentLang = saved;
} catch {
  // Ignore storage restrictions
}

function dict() {
  return window.I18N[currentLang] || window.I18N.ru;
}

/* ---------- Mobile Navigation ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? dict().attrs.menuBtnClose : dict().attrs.menuBtnOpen);
  mobileNav.hidden = !open;
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (e) => {
  if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
  if (e.target.closest('#mobileNav, #menuToggle')) return;
  setMenuOpen(false);
});

/* ---------- Gear Grid & Dialog ---------- */
const gearGrid = document.getElementById('gearGrid');
const gearDialog = document.getElementById('gearDialog');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselCounter = document.getElementById('carouselCounter');
const carouselDots = document.getElementById('carouselDots');
let activeSlideIndex = 0;
let carouselInitialized = false;

function formatSlideNum(n) {
  return String(n).padStart(2, '0');
}

function getCarouselCards() {
  return Array.from(gearGrid.querySelectorAll('.gear-card'));
}

function scrollToSlide(index, smooth = true) {
  const cards = getCarouselCards();
  if (!cards.length) return;
  const clamped = Math.max(0, Math.min(cards.length - 1, index));
  const card = cards[clamped];
  const targetLeft = card.offsetLeft - (gearGrid.clientWidth - card.offsetWidth) / 2;
  gearGrid.scrollTo({ left: Math.max(0, targetLeft), behavior: smooth ? 'smooth' : 'auto' });
  activeSlideIndex = clamped;
  updateCarouselUI();
}

function updateCarouselUI() {
  const cards = getCarouselCards();
  const total = cards.length;
  cards.forEach((c, idx) => c.classList.toggle('is-active', idx === activeSlideIndex));

  if (carouselCounter) {
    carouselCounter.textContent = `${formatSlideNum(activeSlideIndex + 1)} / ${formatSlideNum(total)}`;
  }
  if (carouselPrev) carouselPrev.disabled = activeSlideIndex <= 0;
  if (carouselNext) carouselNext.disabled = activeSlideIndex >= total - 1;

  if (carouselDots) {
    carouselDots.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
      const active = idx === activeSlideIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }
}

function buildCarouselDots(count) {
  if (!carouselDots) return;
  carouselDots.innerHTML = '';
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', `${formatSlideNum(i + 1)} / ${formatSlideNum(count)}`);
    dot.addEventListener('click', () => scrollToSlide(i));
    carouselDots.appendChild(dot);
  }
}

function syncActiveFromScroll() {
  const cards = getCarouselCards();
  if (!cards.length) return;
  const center = gearGrid.scrollLeft + gearGrid.clientWidth / 2;
  let closestIdx = 0;
  let closestDist = Infinity;
  cards.forEach((card, idx) => {
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    const dist = Math.abs(cardCenter - center);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = idx;
    }
  });
  if (closestIdx !== activeSlideIndex) {
    activeSlideIndex = closestIdx;
    updateCarouselUI();
  }
}

function applyCarouselFallbackEffects() {
  if (
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)') ||
    !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    return;
  }
  const cards = getCarouselCards();
  const rect = gearGrid.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  cards.forEach((card) => {
    if (card.classList.contains('is-tilting')) return;
    const cRect = card.getBoundingClientRect();
    const norm = Math.max(-1, Math.min(1, (cRect.left + cRect.width / 2 - center) / (rect.width * 0.55)));
    const scale = 1 - Math.abs(norm) * 0.12;
    const opacity = 1 - Math.abs(norm) * 0.5;
    const rotY = norm * -14;
    card.style.opacity = opacity.toFixed(2);
    card.style.transform = `perspective(1000px) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg)`;
  });
}

let carouselRaf = null;
gearGrid.addEventListener(
  'scroll',
  () => {
    if (carouselRaf) return;
    carouselRaf = requestAnimationFrame(() => {
      carouselRaf = null;
      syncActiveFromScroll();
      applyCarouselFallbackEffects();
    });
  },
  { passive: true }
);

if (carouselPrev) {
  carouselPrev.addEventListener('click', () => scrollToSlide(activeSlideIndex - 1));
}
if (carouselNext) {
  carouselNext.addEventListener('click', () => scrollToSlide(activeSlideIndex + 1));
}

// Desktop pointer drag support for carousel track
let isDraggingTrack = false;
let dragStartX = 0;
let dragStartScroll = 0;
let dragMoved = false;

gearGrid.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' || e.target.closest('a, button')) return;
  isDraggingTrack = true;
  dragMoved = false;
  dragStartX = e.clientX;
  dragStartScroll = gearGrid.scrollLeft;
  gearGrid.classList.add('is-dragging');
});

window.addEventListener('pointermove', (e) => {
  if (!isDraggingTrack) return;
  const dx = e.clientX - dragStartX;
  if (Math.abs(dx) > 6) dragMoved = true;
  gearGrid.scrollLeft = dragStartScroll - dx;
});

window.addEventListener('pointerup', () => {
  if (!isDraggingTrack) return;
  isDraggingTrack = false;
  gearGrid.classList.remove('is-dragging');
  if (dragMoved) {
    syncActiveFromScroll();
    scrollToSlide(activeSlideIndex);
    setTimeout(() => {
      dragMoved = false;
    }, 0);
  }
});

function renderGear(resetScroll = false) {
  const d = dict();
  const items = currentFilter === 'all' ? GEAR_BASE : GEAR_BASE.filter((g) => g.role === currentFilter);
  gearGrid.innerHTML = '';

  for (const base of items) {
    const loc = d.gear[base.id];
    const card = document.createElement('article');
    const isHub = base.id === 'xr18';
    card.className = isHub ? 'gear-card gear-card--hub' : 'gear-card';
    card.dataset.role = base.role;

    const cardLinksHtml =
      base.links.length === 1
        ? `<a class="gear-ext-link" href="${base.links[0].url}" target="_blank" rel="noopener noreferrer" aria-label="${base.model}${d.gearLinkSuffix}">behringer.com ↗</a>`
        : base.links
            .slice(0, isHub ? 3 : base.id === 'poly' ? 2 : 1)
            .map(
              (l) =>
                `<a class="gear-ext-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.name} ↗</a>`
            )
            .join('');

    card.innerHTML = `
      <div class="gear-card-top">
        <span class="gear-index">${base.index}</span>
        <span class="gear-role-badge">${loc.roleLabel}</span>
      </div>
      <h3 class="gear-model">${base.model}</h3>
      <p class="gear-desc">${loc.short}</p>
      <div class="gear-tags">
        ${base.tags.map((t) => `<span class="gear-tag">${t}</span>`).join('')}
      </div>
      <div class="gear-card-foot">
        <button type="button" class="gear-cta" aria-label="${d.text.cardReviewBtn.replace(' →', '')}: ${base.model}">${d.text.cardReviewBtn}</button>
        <div class="gear-ext-links">${cardLinksHtml}</div>
      </div>
    `;

    card.querySelector('.gear-cta').addEventListener('click', () => openGearDialog(base));
    card.addEventListener('click', (e) => {
      if (dragMoved || e.target.closest('a, button')) return;
      openGearDialog(base);
    });
    gearGrid.appendChild(card);
  }

  buildCarouselDots(items.length);
  if (resetScroll || activeSlideIndex >= items.length) {
    const isDesktop = window.matchMedia('(min-width: 960px)').matches;
    const defaultStart = isDesktop && items.length >= 3 ? 1 : 0;
    activeSlideIndex = defaultStart;
    requestAnimationFrame(() => scrollToSlide(defaultStart, false));
  } else {
    updateCarouselUI();
  }
  requestAnimationFrame(applyCarouselFallbackEffects);
}

function populateDialog(base) {
  const d = dict();
  const loc = d.gear[base.id];

  document.getElementById('dialogRole').textContent = `${base.index} // ${loc.roleLabel.toUpperCase()}`;
  document.getElementById('dialogTitle').textContent = base.model;
  document.getElementById('dialogSummary').textContent = loc.summary;
  document.getElementById('dialogTip').textContent = loc.tip;
  document.getElementById('dialogAlt').textContent = loc.alt;

  document.getElementById('dialogSpecs').innerHTML = base.tags
    .map((t) => `<span class="gear-tag">${t}</span>`)
    .join('');

  document.getElementById('dialogLinks').innerHTML = base.links
    .map(
      (link, idx) =>
        `<a class="btn btn-official" href="${link.url}" target="_blank" rel="noopener noreferrer">${idx === 0 ? link.name + d.gearLinkSuffix : link.name} ↗</a>`
    )
    .join('');
}

function openGearDialog(base) {
  activeDialogItemId = base.id;
  populateDialog(base);
  gearDialog.showModal();
}

gearDialog.addEventListener('close', () => {
  activeDialogItemId = null;
});

// Fallback light-dismiss for browsers without <dialog closedby="any">
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  gearDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, gearDialog);
  });
  gearDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, gearDialog)) gearDialog.close();
  });
}

// Filter chips
document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    currentFilter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach((c) => {
      const active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    renderGear(true);
  });
});

/* ---------- Accessible Tabs ---------- */
function setupTabs(shell) {
  const tabs = Array.from(shell.querySelectorAll('[role="tab"]'));
  const panels = Array.from(shell.querySelectorAll('[role="tabpanel"]'));

  function selectTab(targetTab, moveFocus = false) {
    for (const tab of tabs) {
      const active = tab === targetTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }

    const panelId = targetTab.dataset.tabTarget;
    for (const panel of panels) {
      const active = panel.id === panelId;
      if (active) {
        panel.hidden = false;
        panel.tabIndex = 0;
      } else {
        panel.hidden = 'until-found';
        panel.removeAttribute('tabindex');
      }
    }

    targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (moveFocus) targetTab.focus();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(tab);
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;

      if (nextIdx !== -1) {
        e.preventDefault();
        selectTab(tabs[nextIdx], true);
      }
    });
  }

  for (const panel of panels) {
    panel.addEventListener('beforematch', () => {
      const ownerTab = tabs.find((t) => t.dataset.tabTarget === panel.id);
      if (ownerTab) selectTab(ownerTab, false);
    });
  }
}

document.querySelectorAll('[data-tabs]').forEach(setupTabs);

/* ---------- Fallback for Scroll-Driven Reveal ---------- */
if (
  !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches
) {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 }
  );

  reveals.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    observer.observe(el);
  });
}

/* ---------- Live Groove Sequencer Preview (Web Audio API) ---------- */
const TRACKS = [
  {
    id: 'kick',
    label: 'RD-9 // KICK',
    muted: false,
    steps: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  },
  {
    id: 'hat',
    label: 'RD-9 // O.HAT',
    muted: false,
    steps: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
  },
  {
    id: 'edge',
    label: 'EDGE // PERC',
    muted: false,
    steps: [0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0],
  },
  {
    id: 'acid',
    label: 'TD-3-MO // ACID',
    muted: false,
    steps: [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
  },
];

const ACID_NOTES = [
  55.0, 55.0, 65.41, 55.0, 73.42, 55.0, 82.41, 65.41,
  55.0, 55.0, 65.41, 73.42, 55.0, 82.41, 73.42, 65.41,
];

let audioCtx = null;
let noiseBuffer = null;
let isPlaying = false;
let stepIndex = 0;
let timerId = null;
let bpm = 132;
let acidCutoff = 920;

const seqGrid = document.getElementById('seqGrid');
const playToggleBtn = document.getElementById('playToggleBtn');
const playBtnLabel = document.getElementById('playBtnLabel');
const bpmRange = document.getElementById('bpmRange');
const bpmVal = document.getElementById('bpmVal');
const cutoffRange = document.getElementById('cutoffRange');
const cutoffVal = document.getElementById('cutoffVal');
const headerBpm = document.getElementById('headerBpm');
const headerClockState = document.getElementById('headerClockState');
const headerStatus = document.querySelector('.header-status');
const mobileBpm = document.getElementById('mobileBpm');
const mobileClockState = document.getElementById('mobileClockState');
const mobileStatus = document.querySelector('.mobile-status');

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();

    const bufferSize = audioCtx.sampleRate * 0.4;
    noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function triggerKick(time) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(145, time);
  osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

  gain.gain.setValueAtTime(0.85, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(time);
  osc.stop(time + 0.35);
}

function triggerHat(time) {
  const src = audioCtx.createBufferSource();
  src.buffer = noiseBuffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(6800, time);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.16, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  src.start(time);
  src.stop(time + 0.12);
}

function triggerEdge(time, step) {
  const osc = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc.type = 'triangle';
  const base = step % 3 === 0 ? 220 : 310;
  osc.frequency.setValueAtTime(base, time);
  osc.frequency.exponentialRampToValueAtTime(95, time + 0.08);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1300, time);
  filter.Q.setValueAtTime(3.2, time);

  gain.gain.setValueAtTime(0.24, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.09);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(time);
  osc.stop(time + 0.1);
}

function triggerAcid(time, step) {
  const osc = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(ACID_NOTES[step], time);

  filter.type = 'lowpass';
  filter.Q.setValueAtTime(11, time);
  filter.frequency.setValueAtTime(Math.min(acidCutoff * 2.1, 7500), time);
  filter.frequency.exponentialRampToValueAtTime(Math.max(acidCutoff * 0.45, 140), time + 0.16);

  gain.gain.setValueAtTime(0.2, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(time);
  osc.stop(time + 0.19);
}

function buildSequencer() {
  const word = dict().text.stepWord;
  seqGrid.innerHTML = '';

  TRACKS.forEach((track) => {
    const row = document.createElement('div');
    row.className = 'seq-row';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'track-toggle';
    toggle.classList.toggle('is-muted', track.muted);
    toggle.setAttribute('aria-pressed', String(!track.muted));
    toggle.innerHTML = `<span>${track.label}</span><span class="track-dot" aria-hidden="true"></span>`;
    toggle.addEventListener('click', () => {
      track.muted = !track.muted;
      toggle.classList.toggle('is-muted', track.muted);
      toggle.setAttribute('aria-pressed', String(!track.muted));
    });
    row.appendChild(toggle);

    track.steps.forEach((val, sIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-btn';
      btn.dataset.step = String(sIdx);
      if (sIdx % 4 === 0) btn.classList.add('is-beat-start');
      if (val) btn.classList.add('is-on');
      btn.setAttribute('aria-label', `${track.label} ${word} ${sIdx + 1}`);
      btn.setAttribute('aria-pressed', String(Boolean(val)));
      btn.addEventListener('click', () => {
        track.steps[sIdx] = track.steps[sIdx] ? 0 : 1;
        btn.classList.toggle('is-on', Boolean(track.steps[sIdx]));
        btn.setAttribute('aria-pressed', String(Boolean(track.steps[sIdx])));
      });
      row.appendChild(btn);
    });

    seqGrid.appendChild(row);
  });
}

function syncTransportText() {
  const t = dict().text;
  playBtnLabel.textContent = isPlaying ? t.stopGroove : t.playGroove;
  const clockLabel = isPlaying ? t.clockLock : t.clockReady;
  headerClockState.textContent = clockLabel;
  mobileClockState.textContent = clockLabel;
}

function highlightStep(step) {
  seqGrid.querySelectorAll('.step-btn.is-current').forEach((el) => el.classList.remove('is-current'));
  if (step >= 0) {
    seqGrid.querySelectorAll(`.step-btn[data-step="${step}"]`).forEach((el) => el.classList.add('is-current'));
  }
}

function playStep() {
  const now = audioCtx.currentTime;
  const s = stepIndex;

  TRACKS.forEach((track) => {
    if (track.muted || !track.steps[s]) return;
    if (track.id === 'kick') triggerKick(now);
    else if (track.id === 'hat') triggerHat(now);
    else if (track.id === 'edge') triggerEdge(now, s);
    else if (track.id === 'acid') triggerAcid(now, s);
  });

  highlightStep(s);
  stepIndex = (stepIndex + 1) % 16;
}

function restartTimer() {
  clearInterval(timerId);
  const stepMs = (60 / bpm / 4) * 1000;
  timerId = setInterval(playStep, stepMs);
}

function stopSequencer() {
  isPlaying = false;
  clearInterval(timerId);
  timerId = null;
  stepIndex = 0;
  highlightStep(-1);
  playToggleBtn.classList.remove('is-playing');
  playToggleBtn.querySelector('.play-icon').textContent = '▶';
  headerStatus.classList.remove('is-playing');
  mobileStatus.classList.remove('is-playing');
  syncTransportText();
}

playToggleBtn.addEventListener('click', () => {
  if (isPlaying) {
    stopSequencer();
    return;
  }
  ensureAudio();
  isPlaying = true;
  playToggleBtn.classList.add('is-playing');
  playToggleBtn.querySelector('.play-icon').textContent = '■';
  headerStatus.classList.add('is-playing');
  mobileStatus.classList.add('is-playing');
  syncTransportText();
  playStep();
  restartTimer();
});

bpmRange.addEventListener('input', () => {
  bpm = Number(bpmRange.value);
  bpmVal.textContent = String(bpm);
  headerBpm.textContent = `${bpm} BPM`;
  mobileBpm.textContent = `${bpm} BPM`;
  if (isPlaying) restartTimer();
});

cutoffRange.addEventListener('input', () => {
  acidCutoff = Number(cutoffRange.value);
  cutoffVal.textContent = `${acidCutoff} Hz`;
});

/* ---------- Language Switcher ---------- */
function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'ru';
  try {
    localStorage.setItem('blive_lang', currentLang);
  } catch {
    // Ignore storage restrictions
  }

  const d = dict();
  document.documentElement.lang = currentLang;
  document.title = d.metaTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', d.metaDesc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (d.text[key] !== undefined) el.textContent = d.text[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (d.html[key] !== undefined) el.innerHTML = d.html[key];
  });

  document.getElementById('heroImg').alt = d.attrs.heroImgAlt;
  document.getElementById('macroImg').alt = d.attrs.macroImgAlt;
  document.getElementById('stageImg').alt = d.attrs.stageImgAlt;
  document.getElementById('dialogCloseBtn').setAttribute('aria-label', d.attrs.dialogClose);
  const fxBtn = document.getElementById('fxToggle');
  if (fxBtn) fxBtn.setAttribute('title', d.attrs.fxToggleTitle);
  if (carouselPrev) carouselPrev.setAttribute('aria-label', d.attrs.carouselPrev);
  if (carouselNext) carouselNext.setAttribute('aria-label', d.attrs.carouselNext);
  const menuOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-label', menuOpen ? d.attrs.menuBtnClose : d.attrs.menuBtnOpen);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  renderGear(!carouselInitialized);
  carouselInitialized = true;
  if (activeDialogItemId) {
    const activeItem = GEAR_BASE.find((g) => g.id === activeDialogItemId);
    if (activeItem) populateDialog(activeItem);
  }

  syncTransportText();
  // Refresh aria-labels on step buttons without resetting active playback
  const word = d.text.stepWord;
  seqGrid.querySelectorAll('.seq-row').forEach((row, rIdx) => {
    const label = TRACKS[rIdx].label;
    row.querySelectorAll('.step-btn').forEach((btn, sIdx) => {
      btn.setAttribute('aria-label', `${label} ${word} ${sIdx + 1}`);
    });
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

buildSequencer();
applyLanguage(currentLang);

/* ---------- Reliable Back-to-Top Links ---------- */
document.querySelectorAll('a[href="#top"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
});
