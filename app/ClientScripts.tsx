"use client";

import { useEffect } from "react";

export default function ClientScripts() {
  useEffect(() => {
    const BG = document.getElementById("bgCanvas") as HTMLCanvasElement | null;
    if (!BG) return;
    const CTX = BG.getContext("2d");
    if (!CTX) return;

    let W = 0;
    let H = 0;
    let CX = 0;
    let CY = 0;

    const RINGS_DEF = [
      { wz: 0, r: 140, n: 110, thick: 8, yOff: 0 },
      { wz: 200, r: 220, n: 160, thick: 10, yOff: 0 },
      { wz: 440, r: 340, n: 220, thick: 12, yOff: 0 },
      { wz: 640, r: 160, n: 110, thick: 8, yOff: -120 },
      { wz: 700, r: 460, n: 300, thick: 14, yOff: 0 },
      { wz: 940, r: 200, n: 130, thick: 10, yOff: 130 },
      { wz: 1000, r: 540, n: 340, thick: 16, yOff: 0 },
      { wz: 1240, r: 130, n: 90, thick: 7, yOff: 0 },
      { wz: 1300, r: 420, n: 280, thick: 14, yOff: 0 },
      { wz: 1540, r: 180, n: 120, thick: 9, yOff: -100 },
      { wz: 1600, r: 320, n: 220, thick: 12, yOff: 0 },
      { wz: 1840, r: 240, n: 170, thick: 11, yOff: 0 },
      { wz: 2080, r: 180, n: 130, thick: 9, yOff: 0 },
      { wz: 2280, r: 120, n: 90, thick: 7, yOff: 0 },
      { wz: 2440, r: 80, n: 70, thick: 6, yOff: 0 },
    ];

    const A_NOSE = RINGS_DEF[0].wz;
    const A_TAIL = RINGS_DEF[RINGS_DEF.length - 1].wz;

    type Particle = {
      ri: number;
      ang: number;
      rJit: number;
      pulse: number;
      baseA: number;
      sz: number;
    };
    const PARTICLES: Particle[] = [];
    RINGS_DEF.forEach((ring, ri) => {
      for (let i = 0; i < ring.n; i++) {
        const ang = (i / ring.n) * Math.PI * 2 + (Math.random() - 0.5) * 0.04;
        PARTICLES.push({
          ri,
          ang,
          rJit: ring.r + (Math.random() - 0.5) * ring.thick,
          pulse: Math.random() * Math.PI * 2,
          baseA: 0.35 + Math.random() * 0.55,
          sz: 0.7 + Math.random() * 1.4,
        });
      }
    });

    const FOV = 500;
    const MIN_DEPTH = 40;

    let camZ = A_NOSE - 600;
    let targetCamZ = A_NOSE - 600;
    let t = 0;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      if (!BG) return;
      W = BG.width = window.innerWidth;
      H = BG.height = window.innerHeight;
      CX = W / 2;
      CY = H / 2;
    }
    resize();

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);

    type DrawPt = { x: number; y: number; sz: number; alpha: number; dz: number };

    function drawBg() {
      if (!CTX) return;
      CTX.clearRect(0, 0, W, H);
      camZ += (targetCamZ - camZ) * 0.06;

      const pts: DrawPt[] = [];

      for (const p of PARTICLES) {
        const ring = RINGS_DEF[p.ri];
        const wx = Math.cos(p.ang) * p.rJit;
        const wy = Math.sin(p.ang) * p.rJit + ring.yOff;
        const wz = ring.wz;

        const dz = wz - camZ;
        if (dz < MIN_DEPTH || dz > 2200) continue;

        const scale = FOV / dz;
        const sx = CX + wx * scale;
        const sy = CY + wy * scale;

        if (sx < -80 || sx > W + 80 || sy < -80 || sy > H + 80) continue;

        let depthA: number;
        if (dz < 100) depthA = (dz - MIN_DEPTH) / (100 - MIN_DEPTH);
        else if (dz > 1600) depthA = Math.max(0, 1 - (dz - 1600) / 600);
        else depthA = 1;
        if (depthA < 0.01) continue;

        const mdx = sx - mouse.x;
        const mdy = sy - mouse.y;
        const md2 = mdx * mdx + mdy * mdy;
        let ex = 0;
        let ey = 0;
        if (md2 < 7000) {
          const md = Math.sqrt(md2);
          const f = (84 - md) / 84;
          ex = (mdx / md) * f * 14;
          ey = (mdy / md) * f * 14;
        }

        const pulse = 0.55 + 0.45 * Math.sin(t * 1.6 + p.pulse);
        const alpha = p.baseA * depthA * pulse;
        const drawSz = Math.max(0.3, p.sz * scale * 1.2);

        pts.push({ x: sx + ex, y: sy + ey, sz: drawSz, alpha, dz });
      }

      pts.sort((a, b) => b.dz - a.dz);

      for (const v of pts) {
        CTX.beginPath();
        CTX.arc(v.x, v.y, v.sz, 0, Math.PI * 2);
        CTX.fillStyle = `rgba(39,255,176,${v.alpha})`;
        CTX.fill();
      }
    }

    const svcEl = document.getElementById("services");
    const panels = document.querySelectorAll<HTMLDivElement>(".svc-panel");
    let curPanel = 0;

    const CAM_START = A_NOSE - 500;
    const CAM_END = A_TAIL + 300;

    function onScroll() {
      const sy = window.scrollY;
      const ih = window.innerHeight;
      const docH = document.body.scrollHeight;

      const prog = document.getElementById("prog");
      if (prog) prog.style.width = (sy / (docH - ih)) * 100 + "%";

      if (!svcEl) return;
      const svcTop = svcEl.offsetTop;
      const svcEnd = svcTop + svcEl.offsetHeight - ih;

      if (sy < svcTop) {
        const p = svcTop === 0 ? 0 : sy / svcTop;
        targetCamZ = CAM_START + p * (A_NOSE - 100 - CAM_START);
      } else if (sy <= svcEnd) {
        const svcScrolled = sy - svcTop;
        const progress = Math.min(svcScrolled / (4 * ih), 1);
        targetCamZ = A_NOSE - 100 + progress * (CAM_END - (A_NOSE - 100));

        const idx = Math.min(3, Math.floor(svcScrolled / ih));
        if (idx !== curPanel) {
          curPanel = idx;
          panels.forEach((el, i) => el.classList.toggle("active", i === idx));
        }
      } else {
        targetCamZ = CAM_END + (sy - svcEnd) * 0.4;
        if (curPanel !== -1) {
          curPanel = -1;
          panels.forEach((el) => el.classList.remove("active"));
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    type SlidePt = {
      cx: number;
      cy: number;
      rx: number;
      ry: number;
      ang: number;
      alpha: number;
      sz: number;
      pulse: number;
    };
    type SlideData = {
      ctx: CanvasRenderingContext2D;
      W: number;
      H: number;
      pts: SlidePt[];
    };
    const slideData: SlideData[] = [];

    const SLIDE_CFG = [
      [
        { r: 0.36, dy: -0.18, n: 90 },
        { r: 0.5, dy: 0.0, n: 130 },
        { r: 0.38, dy: 0.2, n: 95 },
      ],
      [
        { r: 0.46, dy: -0.12, n: 110 },
        { r: 0.44, dy: 0.14, n: 105 },
      ],
      [
        { r: 0.3, dy: -0.24, n: 75 },
        { r: 0.46, dy: -0.07, n: 115 },
        { r: 0.44, dy: 0.09, n: 110 },
        { r: 0.28, dy: 0.25, n: 70 },
      ],
      [{ r: 0.55, dy: 0, n: 180 }],
    ];

    function drawSlides() {
      if (!slideData.length) return;
      slideData.forEach((sd) => {
        sd.ctx.clearRect(0, 0, sd.W, sd.H);
        sd.pts.forEach((p) => {
          const px = p.cx + Math.cos(p.ang) * p.rx;
          const py = p.cy + Math.sin(p.ang) * p.ry;
          const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + p.pulse);
          sd.ctx.beginPath();
          sd.ctx.arc(px, py, p.sz, 0, Math.PI * 2);
          sd.ctx.fillStyle = `rgba(39,255,176,${p.alpha * pulse})`;
          sd.ctx.fill();
        });
      });
    }

    let rafId = 0;
    function loop() {
      t += 0.016;
      drawBg();
      drawSlides();
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    document
      .querySelectorAll<HTMLCanvasElement>(".car-sl canvas")
      .forEach((c, si) => {
        const parent = c.parentElement;
        c.width = parent?.offsetWidth || 580;
        c.height = parent?.offsetHeight || 360;
        const ctx2 = c.getContext("2d");
        if (!ctx2) return;
        const cfg = SLIDE_CFG[si % SLIDE_CFG.length];
        const pts: SlidePt[] = [];
        cfg.forEach((ring) => {
          const rx = c.width * ring.r;
          const ry = rx * 0.28;
          const cy = c.height * (0.5 + ring.dy);
          const cx = c.width * 0.5;
          for (let i = 0; i < ring.n; i++) {
            pts.push({
              cx,
              cy,
              rx: rx + (Math.random() - 0.5) * 10,
              ry: ry + (Math.random() - 0.5) * 4,
              ang: (i / ring.n) * Math.PI * 2 + (Math.random() - 0.5) * 0.05,
              alpha: 0.25 + Math.random() * 0.55,
              sz: 0.7 + Math.random() * 1.2,
              pulse: Math.random() * Math.PI * 2,
            });
          }
        });
        slideData.push({ ctx: ctx2, W: c.width, H: c.height, pts });
      });

    const cTrk = document.getElementById("cTrk");
    const cSlides = cTrk?.querySelectorAll<HTMLDivElement>(".car-sl");
    const cDots = document.getElementById("cDots");
    let cIdx = 0;

    function goSlide(i: number) {
      if (!cTrk || !cSlides || !cSlides.length) return;
      cIdx = ((i % cSlides.length) + cSlides.length) % cSlides.length;
      cTrk.style.transform = `translateX(-${cIdx * (cSlides[0].offsetWidth + 20)}px)`;
      cDots
        ?.querySelectorAll<HTMLDivElement>(".dot")
        .forEach((d, j) => d.classList.toggle("on", j === cIdx));
    }

    const createdDots: HTMLDivElement[] = [];
    cSlides?.forEach((_, i) => {
      const d = document.createElement("div");
      d.className = "dot" + (i === 0 ? " on" : "");
      d.addEventListener("click", () => goSlide(i));
      cDots?.appendChild(d);
      createdDots.push(d);
    });

    const cPrev = document.getElementById("cPrev");
    const cNext = document.getElementById("cNext");
    const onPrev = () => goSlide(cIdx - 1);
    const onNext = () => goSlide(cIdx + 1);
    cPrev?.addEventListener("click", onPrev);
    cNext?.addEventListener("click", onNext);
    const carouselTimer = window.setInterval(() => goSlide(cIdx + 1), 4200);

    const revealEls = document.querySelectorAll<HTMLElement>(".rv");
    const revealObservers: IntersectionObserver[] = [];
    revealEls.forEach((el) => {
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) e.target.classList.add("in");
        },
        { threshold: 0.1 }
      );
      obs.observe(el);
      revealObservers.push(obs);
    });

    const form = document.getElementById("contactForm") as HTMLFormElement | null;
    const onSubmit = (e: Event) => e.preventDefault();
    form?.addEventListener("submit", onSubmit);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(carouselTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      cPrev?.removeEventListener("click", onPrev);
      cNext?.removeEventListener("click", onNext);
      form?.removeEventListener("submit", onSubmit);
      revealObservers.forEach((o) => o.disconnect());
      createdDots.forEach((d) => d.remove());
    };
  }, []);

  return null;
}
