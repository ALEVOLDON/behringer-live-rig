/* ============================================================
   BEHRINGER LIVE // RIG 26 — Lightweight 3D Canvas & Tilt FX
   Zero dependencies, GPU-friendly, respects reduced motion.
   ============================================================ */

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- 1. Subtle 3D Perspective Wave Grid in Hero ---------- */
  const hero = document.querySelector('.hero');
  if (hero && !prefersReduced) {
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
      let phase = 0;
      let lastTime = performance.now();

      const COLS = 28;
      const ROWS = 14;

      function resize() {
        const rect = hero.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        width = Math.max(300, Math.floor(rect.width));
        height = Math.max(300, Math.floor(rect.height));
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function project(nx, ny, nz) {
        const yaw = pointerX * 0.22 + Math.sin(phase * 0.14) * 0.08;
        const pitch = 0.56 + pointerY * 0.1;

        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const x1 = nx * cosY - nz * sinY;
        const z1 = nx * sinY + nz * cosY;

        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);
        const y2 = ny * cosP - z1 * sinP;
        const z2 = ny * sinP + z1 * cosP;

        const fov = 3.2;
        const dist = fov + z2 + 1.6;
        if (dist <= 0.1) return null;

        const scale = (Math.min(width, height) * 0.92) / dist;
        const centerX = width > 900 ? width * 0.72 : width * 0.5;
        const centerY = width > 900 ? height * 0.58 : height * 0.64;

        return {
          x: centerX + x1 * scale,
          y: centerY - y2 * scale,
          depth: dist,
        };
      }

      function draw(now) {
        if (!isVisible || document.hidden) {
          rafId = null;
          return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const playing = document.querySelector('.header-status')?.classList.contains('is-playing');
        const speed = playing ? 1.55 : 0.62;
        const amp = playing ? 0.34 : 0.22;

        phase += dt * speed;
        pointerX += (targetX - pointerX) * 0.06;
        pointerY += (targetY - pointerY) * 0.06;

        ctx.clearRect(0, 0, width, height);

        const grid = [];
        for (let r = 0; r <= ROWS; r += 1) {
          const rowPts = [];
          const nz = (r / ROWS - 0.5) * 2.4;
          for (let c = 0; c <= COLS; c += 1) {
            const nx = (c / COLS - 0.5) * 3.1;
            const waveA = Math.sin(nx * 2.1 + phase * 1.4) * Math.cos(nz * 1.8 - phase * 0.9);
            const waveB = Math.sin(Math.hypot(nx, nz) * 3.0 - phase * 2.0) * 0.45;
            const ny = (waveA + waveB) * amp - 0.18;
            rowPts.push({ p: project(nx, ny, nz), h: waveA + waveB });
          }
          grid.push(rowPts);
        }

        // Draw subtle horizontal wave ribbons
        for (let r = 0; r <= ROWS; r += 1) {
          const fadeRow = 1 - Math.abs(r / ROWS - 0.5) * 1.5;
          const alpha = Math.max(0.03, Math.min(0.32, fadeRow * (playing ? 0.34 : 0.22)));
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
          ctx.strokeStyle =
            r % 3 === 0 ? `rgba(255, 94, 26, ${alpha.toFixed(3)})` : `rgba(243, 244, 246, ${(alpha * 0.48).toFixed(3)})`;
          ctx.lineWidth = r % 3 === 0 ? 1.25 : 0.75;
          ctx.stroke();
        }

        // Draw sparse vertical depth lines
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
          ctx.strokeStyle = playing ? 'rgba(255, 94, 26, 0.13)' : 'rgba(255, 255, 255, 0.065)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        // Draw glowing crest nodes
        for (let r = 0; r <= ROWS; r += 2) {
          for (let c = 0; c <= COLS; c += 4) {
            const item = grid[r][c];
            if (!item.p || item.h < 0.42) continue;
            const radius = Math.min(2.6, Math.max(1.0, item.h * 1.9));
            ctx.beginPath();
            ctx.arc(item.p.x, item.p.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 118, 56, ${(playing ? 0.85 : 0.55).toFixed(2)})`;
            ctx.fill();
          }
        }

        rafId = requestAnimationFrame(draw);
      }

      function ensureLoop() {
        if (!rafId && isVisible && !document.hidden) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(draw);
        }
      }

      if (finePointer) {
        hero.addEventListener(
          'pointermove',
          (e) => {
            const rect = hero.getBoundingClientRect();
            targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          },
          { passive: true }
        );
        hero.addEventListener(
          'pointerleave',
          () => {
            targetX = 0;
            targetY = 0;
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
  if (!prefersReduced && finePointer) {
    const TILT_SELECTOR = '.gear-card, .fx-card, .caveat-card';

    document.addEventListener(
      'pointermove',
      (e) => {
        const card = e.target.closest(TILT_SELECTOR);
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 7.5;
        const rotX = (0.5 - py) * 6.5;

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
})();
