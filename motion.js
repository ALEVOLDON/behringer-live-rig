/* ============================================================
   BEHRINGER LIVE // RIG 26 — Lightweight 3D Canvas & Tilt FX
   Zero dependencies, GPU-friendly, respects reduced motion.
   ============================================================ */

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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
})();
