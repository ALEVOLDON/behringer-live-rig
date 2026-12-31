/* ============================================================
   BEHRINGER LIVE // RIG 26 — Lightweight 3D Canvas & Tilt FX
   Zero dependencies, GPU-friendly, respects reduced motion.
   ============================================================ */

(() => {
  const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // User override stored in localStorage ('on' | 'off'), defaults to system preference
  let fxEnabled = !systemReduced;
  try {
    const savedFx = localStorage.getItem('blive_fx');
    if (savedFx === 'on') fxEnabled = true;
    else if (savedFx === 'off') fxEnabled = false;
  } catch {
    // Ignore storage restrictions
  }

  let prefersReduced = !fxEnabled;

  const fxToggle = document.getElementById('fxToggle');
  function syncFxButton() {
    if (!fxToggle) return;
    fxToggle.classList.toggle('is-active', fxEnabled);
    fxToggle.setAttribute('aria-pressed', String(fxEnabled));
    fxToggle.textContent = fxEnabled ? 'FX' : 'FX OFF';
  }
  syncFxButton();

  /* Always-on subtle scroll progress bar (hands off cleanly once GSAP initializes) */
  let gsapInitialized = false;
  const progressBarEl = document.getElementById('scrollProgress');
  function updateScrollBarFallback() {
    if (gsapInitialized || !progressBarEl) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    progressBarEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  window.addEventListener('scroll', updateScrollBarFallback, { passive: true });
  window.addEventListener('resize', updateScrollBarFallback, { passive: true });
  updateScrollBarFallback();

  let startWaveLoop = null;
  /* ---------- 1. 3D Perspective Wave Grid + Rings in Hero ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-3d-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const heroMedia = hero.querySelector('.hero-media');
    if (heroMedia) {
      heroMedia.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let dpr = 1;
      let rafId = null;
      let isVisible = true;
      let pointerX = 0;
      let pointerY = 0;
      let targetX = 0;
      let targetY = 0;
      let phase = 0.65;
      let lastTime = performance.now();

      const COLS = 30;
      const ROWS = 16;

      function resize() {
        const rect = hero.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(300, Math.floor(rect.width));
        height = Math.max(300, Math.floor(rect.height));
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (prefersReduced) {
          renderFrame(false);
        }
      }

      function project(nx, ny, nz) {
        const yaw = pointerX * 0.28 + Math.sin(phase * 0.2) * 0.14;
        const pitch = 0.52 + pointerY * 0.12;

        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const x1 = nx * cosY - nz * sinY;
        const z1 = nx * sinY + nz * cosY;

        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);
        const y2 = ny * cosP - z1 * sinP;
        const z2 = ny * sinP + z1 * cosP;

        const fov = 3.0;
        const dist = fov + z2 + 1.4;
        if (dist <= 0.1) return null;

        const scale = (Math.min(width, height) * 1.08) / dist;
        const centerX = width > 900 ? width * 0.72 : width * 0.5;
        const centerY = width > 900 ? height * 0.54 : height * 0.62;

        return {
          x: centerX + x1 * scale,
          y: centerY - y2 * scale,
          depth: dist,
        };
      }

      function drawOrbitRing(radius, yOffset, tiltZ, color, lineWidth) {
        const segs = 64;
        ctx.beginPath();
        let started = false;
        const cosT = Math.cos(tiltZ);
        const sinT = Math.sin(tiltZ);
        for (let i = 0; i <= segs; i += 1) {
          const a = (i / segs) * Math.PI * 2 + phase * 0.25;
          const rx = Math.cos(a) * radius;
          const rz = Math.sin(a) * radius;
          const nx = rx * cosT;
          const ny = yOffset + rx * sinT;
          const pt = project(nx, ny, rz);
          if (!pt) continue;
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }

      function renderFrame(playing) {
        const amp = playing ? 0.46 : 0.34;
        ctx.clearRect(0, 0, width, height);

        // Ambient radial glow behind the 3D wave
        const gx = width > 900 ? width * 0.73 : width * 0.5;
        const gy = width > 900 ? height * 0.48 : height * 0.58;
        const gr = Math.min(width, height) * 0.52;
        const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        grad.addColorStop(0, playing ? 'rgba(255, 94, 26, 0.26)' : 'rgba(255, 94, 26, 0.16)');
        grad.addColorStop(0.55, 'rgba(255, 94, 26, 0.05)');
        grad.addColorStop(1, 'rgba(255, 94, 26, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Floating 3D orbital rings
        drawOrbitRing(1.08, 0.34, 0.22, playing ? 'rgba(255, 118, 56, 0.58)' : 'rgba(255, 94, 26, 0.42)', 1.25);
        drawOrbitRing(0.76, 0.52, -0.35, 'rgba(243, 244, 246, 0.22)', 0.95);

        const grid = [];
        for (let r = 0; r <= ROWS; r += 1) {
          const rowPts = [];
          const nz = (r / ROWS - 0.5) * 2.5;
          for (let c = 0; c <= COLS; c += 1) {
            const nx = (c / COLS - 0.5) * 3.2;
            const waveA = Math.sin(nx * 2.15 + phase * 1.45) * Math.cos(nz * 1.75 - phase * 0.9);
            const waveB = Math.sin(Math.hypot(nx, nz) * 3.1 - phase * 2.1) * 0.55;
            const h = waveA + waveB;
            const ny = h * amp - 0.2;
            rowPts.push({ p: project(nx, ny, nz), h });
          }
          grid.push(rowPts);
        }

        // Horizontal wave ribbons
        for (let r = 0; r <= ROWS; r += 1) {
          const fadeRow = 1 - Math.abs(r / ROWS - 0.5) * 1.35;
          const isAccent = r % 2 === 0;
          const alpha = Math.max(0.08, Math.min(0.68, fadeRow * (playing ? 0.72 : 0.55)));
          ctx.beginPath();
          let started = false;
          for (let c = 0; c <= COLS; c += 1) {
            const pt = grid[r][c].p;
            if (!pt) continue;
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          }
          ctx.strokeStyle = isAccent
            ? `rgba(255, 106, 42, ${alpha.toFixed(3)})`
            : `rgba(243, 244, 246, ${(alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = isAccent ? 1.5 : 0.85;
          ctx.stroke();
        }

        // Vertical depth ribs
        for (let c = 0; c <= COLS; c += 2) {
          ctx.beginPath();
          let started = false;
          for (let r = 0; r <= ROWS; r += 1) {
            const pt = grid[r][c].p;
            if (!pt) continue;
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          }
          ctx.strokeStyle = playing ? 'rgba(255, 94, 26, 0.24)' : 'rgba(255, 255, 255, 0.12)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Glowing crest nodes
        for (let r = 0; r <= ROWS; r += 2) {
          for (let c = 0; c <= COLS; c += 3) {
            const item = grid[r][c];
            if (!item.p || item.h < 0.32) continue;
            const radius = Math.min(3.4, Math.max(1.4, item.h * 2.2));
            ctx.beginPath();
            ctx.arc(item.p.x, item.p.y, radius * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 94, 26, ${(playing ? 0.22 : 0.14).toFixed(2)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(item.p.x, item.p.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 165, 118, ${(playing ? 0.95 : 0.78).toFixed(2)})`;
            ctx.fill();
          }
        }
      }

      function draw(now) {
        if (!isVisible || document.hidden) {
          rafId = null;
          return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const playing = document.querySelector('.header-status')?.classList.contains('is-playing');
        phase += dt * (playing ? 1.65 : 0.72);
        pointerX += (targetX - pointerX) * 0.07;
        pointerY += (targetY - pointerY) * 0.07;

        renderFrame(Boolean(playing));
        rafId = requestAnimationFrame(draw);
      }

      function ensureLoop() {
        if (prefersReduced) {
          renderFrame(false);
          return;
        }
        if (!rafId && isVisible && !document.hidden) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(draw);
        }
      }
      startWaveLoop = ensureLoop;

      if (finePointer) {
        hero.addEventListener(
          'pointermove',
          (e) => {
            const rect = hero.getBoundingClientRect();
            targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            if (prefersReduced) {
              pointerX = targetX;
              pointerY = targetY;
              renderFrame(false);
            }
          },
          { passive: true }
        );
        hero.addEventListener(
          'pointerleave',
          () => {
            targetX = 0;
            targetY = 0;
            if (prefersReduced) {
              pointerX = 0;
              pointerY = 0;
              renderFrame(false);
            }
          },
          { passive: true }
        );
      }

      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) ensureLoop();
        },
        { threshold: 0.02 }
      );
      io.observe(hero);

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && isVisible) ensureLoop();
      });

      window.addEventListener('resize', resize, { passive: true });
      resize();
      ensureLoop();
    }
  }

  /* ---------- 2. Subtle 3D Tilt + Amber Glare on Interactive Cards ---------- */
  if (finePointer) {
    const TILT_SELECTOR = '.gear-card, .fx-card, .caveat-card';

    document.addEventListener(
      'pointermove',
      (e) => {
        if (prefersReduced) return;
        const card = e.target.closest(TILT_SELECTOR);
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 9;
        const rotX = (0.5 - py) * 7.5;

        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.setProperty('--rx', `${rotX.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${rotY.toFixed(2)}deg`);
        card.classList.add('is-tilting');
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerout',
      (e) => {
        const card = e.target.closest(TILT_SELECTOR);
        if (!card) return;
        if (e.relatedTarget && card.contains(e.relatedTarget)) return;
        card.classList.remove('is-tilting');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      },
      { passive: true }
    );
  }

  /* ---------- 3. GSAP 3 + ScrollTrigger Choreography ---------- */
  function initGsap() {
    if (gsapInitialized || prefersReduced || !window.gsap || !window.ScrollTrigger) return;
    gsapInitialized = true;
    window.removeEventListener('scroll', updateScrollBarFallback);
    window.removeEventListener('resize', updateScrollBarFallback);
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap-active');

    // Top scroll progress bar
    const progressBar = document.getElementById('scrollProgress');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    }

    // Hero intro timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('.hero .eyebrow', { y: 18, opacity: 0, duration: 0.55 })
      .from('.hero .hero-title', { y: 30, opacity: 0, duration: 0.72 }, '-=0.32')
      .from('.hero .hero-lead', { y: 20, opacity: 0, duration: 0.55 }, '-=0.42')
      .from('.hero .hero-actions .btn', { y: 16, opacity: 0, stagger: 0.1, duration: 0.48, clearProps: 'transform' }, '-=0.32')
      .from('.hero .hero-metrics .metric', { y: 18, opacity: 0, stagger: 0.08, duration: 0.5, clearProps: 'transform' }, '-=0.3');

    // Subtle Hero image scroll depth
    const heroImg = document.querySelector('.hero-img');
    if (heroImg && hero) {
      gsap.fromTo(
        heroImg,
        { scale: 1, y: 0 },
        {
          scale: 1.09,
          y: 52,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    // Parallax depth on full-bleed bands (Macro & Club Stage)
    document.querySelectorAll('.macro-media img, .stage-media img').forEach((img) => {
      const band = img.closest('section');
      if (!band) return;
      gsap.fromTo(
        img,
        { scale: 1.12, yPercent: -6 },
        {
          scale: 1.12,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: band,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // Section reveals with clean scroll-triggered stagger
    document.querySelectorAll('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Staggered cards inside Caveats & Routing Notes
    document.querySelectorAll('.caveats-grid, .routing-notes, .fx-grid').forEach((group) => {
      const children = group.children;
      if (!children.length) return;
      gsap.from(children, {
        y: 24,
        opacity: 0,
        duration: 0.62,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // Smooth micro-bounce on tab switches
    document.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const panelId = tab.dataset.tabTarget;
        const inner = panelId ? document.querySelector(`#${panelId} .panel-inner`) : null;
        if (inner) {
          gsap.fromTo(
            inner,
            { y: 12, opacity: 0.35 },
            { y: 0, opacity: 1, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    });

    // Subtle magnetic hover on primary CTA buttons (desktop mouse only)
    if (finePointer) {
      document.querySelectorAll('.btn-primary').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
          gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
        });
        btn.addEventListener('pointerleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)', clearProps: 'transform' });
        });
      });
    }

    // Keep triggers synced after dynamic filter updates
    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    });
  }

  initGsap();

  if (fxToggle) {
    fxToggle.addEventListener('click', () => {
      fxEnabled = !fxEnabled;
      try {
        localStorage.setItem('blive_fx', fxEnabled ? 'on' : 'off');
      } catch {
        // Ignore storage restrictions
      }
      prefersReduced = !fxEnabled;
      syncFxButton();
      if (fxEnabled) {
        initGsap();
        if (typeof startWaveLoop === 'function') startWaveLoop();
      } else {
        window.location.reload();
      }
    });
  }
})();
