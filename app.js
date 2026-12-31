/* ============================================================
   BEHRINGER LIVE // RIG 26 — Interactivity & Live Groove Engine
   ============================================================ */

const GEAR = [
  {
    id: 'bcr32',
    index: '01',
    role: 'control',
    roleLabel: 'Мозг / Секвенсор',
    model: 'BCR32',
    short: 'Встроенный Zaquencer (4 дорожки × 32 шага), энкодеры с LED-кольцами, выходы MIDI и CV/Gate.',
    summary: 'Современный наследник легендарного BCR2000 с заводской прошивкой ZAQ Audio Zaquencer. Работает как главный мозг всего DAWless-сетапа: секвенсит синты, хранит паттерны и даёт 32 бесконечных энкодера для мгновенного контроля фильтров, панорамы и посылов XR18.',
    tags: ['Zaquencer 4×32', 'MIDI + CV/Gate', '32 Encoders'],
    tip: 'Переведи часть энкодеров на CC-управление посылами реверба и дилея в XR18 — сможешь делать плавные дубы и ямы одной рукой, пока другой переключаешь паттерны на RD-9.',
    alt: 'Behringer Swing (если нужны клавиши и компактный секвенсор) или внешний секвенсор вроде RS-9 для ритм-триггеров.',
    links: [{ label: 'BCR32 на behringer.com', url: 'https://www.behringer.com/en/products/0715-AAW' }],
  },
  {
    id: 'rd9',
    index: '02',
    role: 'rhythm',
    roleLabel: 'Основная драм-машина',
    model: 'RD-9',
    short: 'Легендарный 909-й панч, аналоговые акценты, лайв-секвенсор и 10 независимых выходов.',
    summary: 'Железный фундамент для техно, электро и хауса. Аналоговая бочка пробивает любой клубный звук, а встроенный Wave Designer и аналоговый фильтр позволяют «раскачать» весь кит прямо во время перехода.',
    tags: ['TR-909 DNA', '10 Indiv Outs', 'Wave Designer'],
    tip: 'Всегда выводи Kick Out отдельным кабелем на CH 01 микшера: так ты получишь чистый триггер для сайдчейна и сможешь резать низ у остальных барабанов без потери удара.',
    alt: 'RD-8 (более мягкий, глубокий 808-й характер) или LM Drum для 8/12-битного сэмплерного саунда.',
    links: [
      { label: 'RD-9 на behringer.com', url: 'https://www.behringer.com/en/products/0704-AAB' },
      { label: 'LM Drum', url: 'https://www.behringer.com/en/products/0704-AAC' },
    ],
  },
  {
    id: 'edge',
    index: '03',
    role: 'rhythm',
    roleLabel: 'Перкуссия и грув',
    model: 'Edge',
    short: 'Полумодульный перкуссионный синт в духе DFAM для злых металлических лупов и саб-пульсаций.',
    summary: 'Секретное оружие против стерильной «квадратности». Два осциллятора, шум, аналоговый фильтр и 8-шаговый секвенсор с патч-панелью дают живой индустриальный грув, который хочется слушать по десять минут без изменений.',
    tags: ['DFAM Style', 'Semi-Modular', '8-Step Seq'],
    tip: 'Синхронизируй Edge аналоговым кабелем с Sync Out RD-9, а на яме плавно уводи его в длинный hall-реверб — получается моментальный рэйв-атмосферный брейк.',
    alt: 'Syncussion SY-1 для классических 70s/электро-томов и резкой аналоговой перкуссии.',
    links: [{ label: 'Edge на behringer.com', url: 'https://www.behringer.com/en/products/0718-ABM' }],
  },
  {
    id: 'spice',
    index: '04',
    role: 'rhythm',
    roleLabel: 'Полиритмы и гипноз',
    model: 'Spice',
    short: 'Полиритмический и сабгармонический синт в духе Subharmonicon для переплетающихся рисунков.',
    summary: 'Четыре параллельных полиритмических генератора + сабгармоники строят сложные математические петли. В паре с прямой бочкой RD-9 это звучит дорого, гипнотически и практически не надоедает.',
    tags: ['Polyrhythms', 'Subharmonics', 'Patch Bay'],
    tip: 'Отправляй Spice в стерео-дилей на 3/16 и срезай ему частоты ниже 120 Гц — он идеально заполнит середину вокруг баса TD-3-MO.',
    alt: 'Crave (если хочется более предсказуемый, классический 16-шаговый арпеджио/бас голос).',
    links: [{ label: 'Spice на behringer.com', url: 'https://www.behringer.com/en/products/0718-ACD' }],
  },
  {
    id: 'td3mo',
    index: '05',
    role: 'bass',
    roleLabel: 'Эйсид / бас-линия',
    model: 'TD-3-MO',
    short: 'Мод-версия 303-го: саб-осциллятор, мощный драйв фильтра, расширенный accent и CV/Gate.',
    summary: 'Когда нужен тот самый скользящий кислотный нерв. Версия MO («Modded Out») добавляет саб-слой, фильтр FM, мутацию паттернов и агрессивный перегруз, которого часто не хватает обычному 303-му.',
    tags: ['303 Modded', 'Sub Osc', 'Filter Drive'],
    tip: 'Повесь на канал CH 06 мягкий сайдчейн от бочки RD-9 и не бойся открывать резонанс на 75–85% прямо перед дропом.',
    alt: 'Behringer Grind — гибридный синт (движок Plaits + аналоговый ladder-фильтр), если вместо чистого эйсида нужен широкий саунд-дизайн.',
    links: [
      { label: 'TD-3-MO на behringer.com', url: 'https://www.behringer.com/en/products/0718-ABX' },
      { label: 'Grind', url: 'https://www.behringer.com/en/products/0718-ACI' },
    ],
  },
  {
    id: 'poly',
    index: '06',
    role: 'synth',
    roleLabel: 'Аккорды и пэды',
    model: 'Pro-800 / DeepMind 12D',
    short: 'Выбор между пробивным 8-голосным аналогом (Pro-800) и 12-голосным DeepMind 12D с топовыми FX.',
    summary: 'Оба выпускаются в удобном десктоп-формате без лишних клавиш. Pro-800 берёт сырым аналоговым характером Prophet-600 для резких техно-стабов. DeepMind 12D даёт 12 голосов и встроенный процессор эффектов TC Electronic / Klark Teknik.',
    tags: ['8 / 12 Voices', 'Desktop Analog', 'Chords & Pads'],
    tip: 'Используй BCR32 на MIDI Ch 1: сохрани пару пустых аккордовых пресетов и играй их с медленным открытием фильтра во время затянутых переходов.',
    alt: 'Behringer Wave (8-голосный гибридный wavetable) — для ледяных, цифровых, неаналоговых фактур.',
    links: [
      { label: 'Pro-800 на behringer.com', url: 'https://www.behringer.com/en/products/0718-ABF' },
      { label: 'DeepMind 12D', url: 'https://www.behringer.com/en/products/0718-AAA' },
      { label: 'Wave', url: 'https://www.behringer.com/en/products/0722-ABD' },
    ],
  },
  {
    id: 'xr18',
    index: '07',
    role: 'control',
    roleLabel: 'Микшер, FX и запись',
    model: 'X Air XR18',
    short: '16 комбо-входов, встроенный DSP на каждом канале, сайдчейн от бочки и запись 18×18 по USB.',
    summary: 'Компактный цифровой «мозг» аудиотракта. Заменяет аналоговый пульт, компрессоры и стойку педалей эффектов: все ревербы, дилеи, EQ и динамика сохраняются в сценах и мгновенно вызываются перед сетом.',
    tags: ['18×18 USB', 'Sidechain DSP', '4 FX Engines'],
    tip: 'В клубе подключай iPad или ноутбук по Ethernet (или через свой 5 ГГц роутер), а встроенный 2.4 ГГц Wi-Fi держи выключенным.',
    alt: 'FLOW 8 для сверхкомпактного рюкзачного сетапа или WING Rack (4U, 48 стерео-каналов, SD-запись) для фестивалей.',
    links: [
      { label: 'X Air XR18 на behringer.com', url: 'https://www.behringer.com/en/products/0605-AAD' },
      { label: 'FLOW 8', url: 'https://www.behringer.com/en/products/0603-AEW' },
      { label: 'WING Rack', url: 'https://www.behringer.com/en/products/0604-AAE' },
    ],
  },
];

/* ---------- Render Gear Cards ---------- */
const gearGrid = document.getElementById('gearGrid');
const gearDialog = document.getElementById('gearDialog');

function renderGear(filter = 'all') {
  const items = filter === 'all' ? GEAR : GEAR.filter((g) => g.role === filter);
  gearGrid.innerHTML = '';

  for (const item of items) {
    const card = document.createElement('article');
    card.className = 'gear-card';
    card.dataset.role = item.role;

    const primaryLinks = item.links || [];
    const cardLinksHtml =
      primaryLinks.length === 1
        ? `<a class="gear-ext-link" href="${primaryLinks[0].url}" target="_blank" rel="noopener noreferrer" aria-label="Официальная страница ${item.model} на behringer.com">behringer.com ↗</a>`
        : primaryLinks
            .slice(0, item.id === 'poly' ? 2 : 1)
            .map(
              (l) =>
                `<a class="gear-ext-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label.replace(' на behringer.com', '')} ↗</a>`
            )
            .join('');

    card.innerHTML = `
      <div class="gear-card-top">
        <span class="gear-index">${item.index}</span>
        <span class="gear-role-badge">${item.roleLabel}</span>
      </div>
      <h3 class="gear-model">${item.model}</h3>
      <p class="gear-desc">${item.short}</p>
      <div class="gear-tags">
        ${item.tags.map((t) => `<span class="gear-tag">${t}</span>`).join('')}
      </div>
      <div class="gear-card-foot">
        <button type="button" class="gear-cta" aria-label="Открыть разбор ${item.model}">Разбор →</button>
        <div class="gear-ext-links">${cardLinksHtml}</div>
      </div>
    `;

    card.querySelector('.gear-cta').addEventListener('click', () => openGearDialog(item));
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      openGearDialog(item);
    });
    gearGrid.appendChild(card);
  }
}

function openGearDialog(item) {
  document.getElementById('dialogRole').textContent = `${item.index} // ${item.roleLabel.toUpperCase()}`;
  document.getElementById('dialogTitle').textContent = item.model;
  document.getElementById('dialogSummary').textContent = item.summary;
  document.getElementById('dialogTip').textContent = item.tip;
  document.getElementById('dialogAlt').textContent = item.alt;

  const specsEl = document.getElementById('dialogSpecs');
  specsEl.innerHTML = item.tags.map((t) => `<span class="gear-tag">${t}</span>`).join('');

  const linksEl = document.getElementById('dialogLinks');
  linksEl.innerHTML = (item.links || [])
    .map(
      (link) =>
        `<a class="btn btn-official" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} ↗</a>`
    )
    .join('');

  gearDialog.showModal();
}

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
    const filter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach((c) => {
      const active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    renderGear(filter);
  });
});

renderGear('all');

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
      btn.setAttribute('aria-label', `${track.label} шаг ${sIdx + 1}`);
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
  playBtnLabel.textContent = 'PLAY GROOVE';
  headerStatus.classList.remove('is-playing');
  headerClockState.textContent = 'CLOCK READY';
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
  playBtnLabel.textContent = 'STOP GROOVE';
  headerStatus.classList.add('is-playing');
  headerClockState.textContent = 'CLOCK LOCK';
  playStep();
  restartTimer();
});

bpmRange.addEventListener('input', () => {
  bpm = Number(bpmRange.value);
  bpmVal.textContent = String(bpm);
  headerBpm.textContent = `${bpm} BPM`;
  if (isPlaying) restartTimer();
});

cutoffRange.addEventListener('input', () => {
  acidCutoff = Number(cutoffRange.value);
  cutoffVal.textContent = `${acidCutoff} Hz`;
});

buildSequencer();
