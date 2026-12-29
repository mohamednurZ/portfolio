import { useEffect, useRef } from "react";

// Full-page animated backdrop: PCB traces with signal pulses running along them, sparks where a
// pulse ends, a few microchips with blinking pins, scrolling clock waveforms, and a cursor glow.

type Pt = { x: number; y: number };
type Trace = { pts: Pt[]; len: number[]; total: number };
type Pulse = { t: Trace; d: number; speed: number; tail: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number };
type Chip = { x: number; y: number; w: number; h: number; phase: number };

const GRID = 44;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function buildTrace(W: number, H: number): Trace {
  let x = Math.round(rand(0, W) / GRID) * GRID;
  let y = Math.round(rand(0, H) / GRID) * GRID;
  const pts: Pt[] = [{ x, y }];
  let dir = Math.floor(Math.random() * 4);
  const dirs: Pt[] = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }];
  const segs = 4 + Math.floor(Math.random() * 6);
  for (let i = 0; i < segs; i++) {
    const n = 2 + Math.floor(Math.random() * 6);
    x += dirs[dir].x * n * GRID;
    y += dirs[dir].y * n * GRID;
    pts.push({ x, y });
    dir = (dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
  }
  const len: number[] = [0];
  for (let i = 1; i < pts.length; i++) {
    len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return { pts, len, total: len[len.length - 1] };
}

function pointAt(t: Trace, d: number): Pt {
  let i = 1;
  while (i < t.len.length - 1 && t.len[i] < d) i++;
  const seg = t.len[i] - t.len[i - 1] || 1;
  const k = (d - t.len[i - 1]) / seg;
  return {
    x: t.pts[i - 1].x + (t.pts[i].x - t.pts[i - 1].x) * k,
    y: t.pts[i - 1].y + (t.pts[i].y - t.pts[i - 1].y) * k,
  };
}

export function SignalBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1;
    let traces: Trace[] = [];
    let pulses: Pulse[] = [];
    let sparks: Spark[] = [];
    let chips: Chip[] = [];
    let accent = "242,166,90";
    let light = false;
    const mouse = { x: -999, y: -999 };
    let scrollY = window.scrollY;

    function readTheme() {
      light = document.documentElement.dataset.theme === "light";
      const hex = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim();
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
      if (m) accent = `${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)}`;
    }

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight + 400; // extra height for parallax travel
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      canvas!.style.width = W + "px";
      canvas!.style.height = H + "px";
      const count = Math.max(14, Math.round((W * H) / 60000));
      traces = Array.from({ length: count }, () => buildTrace(W, H));
      pulses = traces.flatMap((t) =>
        Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => ({
          t,
          d: rand(0, t.total),
          speed: rand(90, 220),
          tail: rand(50, 110),
        }))
      );
      chips = Array.from({ length: Math.max(3, Math.round(W / 420)) }, () => ({
        x: Math.round(rand(60, W - 160) / GRID) * GRID,
        y: Math.round(rand(60, H - 160) / GRID) * GRID,
        w: GRID * 2,
        h: GRID * 2,
        phase: rand(0, 6),
      }));
    }

    function burst(x: number, y: number, n: number) {
      for (let i = 0; i < n; i++) {
        const a = rand(0, Math.PI * 2);
        const s = rand(30, 130);
        sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: rand(0.3, 0.8) });
      }
    }

    function draw(time: number, dt: number) {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, W, H);
      ctx!.globalCompositeOperation = light ? "source-over" : "lighter";
      const base = light ? 0.2 : 0.1;
      const par = scrollY * 0.18;
      ctx!.save();
      ctx!.translate(0, -par);

      // traces
      ctx!.lineWidth = 1.2;
      ctx!.lineJoin = "round";
      ctx!.strokeStyle = `rgba(${accent},${base})`;
      for (const t of traces) {
        ctx!.beginPath();
        t.pts.forEach((p, i) => (i ? ctx!.lineTo(p.x, p.y) : ctx!.moveTo(p.x, p.y)));
        ctx!.stroke();
        for (const p of [t.pts[0], t.pts[t.pts.length - 1]]) {
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx!.stroke();
        }
      }

      // chips
      for (const c of chips) {
        ctx!.strokeStyle = `rgba(${accent},${base * 1.6})`;
        ctx!.strokeRect(c.x, c.y, c.w, c.h);
        ctx!.strokeRect(c.x + 10, c.y + 10, c.w - 20, c.h - 20);
        for (let i = 0; i < 4; i++) {
          const o = 12 + i * 20;
          for (const [px, py, qx, qy] of [
            [c.x + o, c.y, c.x + o, c.y - 8],
            [c.x + o, c.y + c.h, c.x + o, c.y + c.h + 8],
            [c.x, c.y + o, c.x - 8, c.y + o],
            [c.x + c.w, c.y + o, c.x + c.w + 8, c.y + o],
          ]) {
            ctx!.beginPath();
            ctx!.moveTo(px, py);
            ctx!.lineTo(qx, qy);
            ctx!.stroke();
          }
          const on = Math.sin(time / 380 + c.phase + i * 1.7) > 0.35;
          if (on) {
            ctx!.fillStyle = `rgba(${accent},${light ? 0.55 : 0.5})`;
            ctx!.fillRect(c.x + o - 2, c.y - 12, 4, 4);
          }
        }
        // "computing" cell inside the die
        const cells = 4;
        for (let i = 0; i < cells * cells; i++) {
          const on = Math.sin(time / 260 + c.phase * 3 + i * 2.3) > 0.55;
          if (on) {
            ctx!.fillStyle = `rgba(${accent},${light ? 0.35 : 0.28})`;
            ctx!.fillRect(c.x + 14 + (i % cells) * 14, c.y + 14 + Math.floor(i / cells) * 14, 10, 10);
          }
        }
      }

      // clock waveforms
      ctx!.strokeStyle = `rgba(${accent},${base * 1.4})`;
      ctx!.lineWidth = 1.2;
      const rows = Math.max(2, Math.round(H / 700));
      for (let r = 0; r < rows; r++) {
        const y = ((r + 0.5) / rows) * H + 90 * Math.sin(r * 5.3);
        const per = 38 + r * 10;
        const off = (time / 18) % (per * 2);
        ctx!.beginPath();
        for (let x = -per * 2 - off; x < W + per; x += per) {
          const hi = (Math.round((x + off) / per) & 1) === 0;
          const yy = y + (hi ? -12 : 12);
          ctx!.lineTo(x, yy);
          ctx!.lineTo(x + per, yy);
        }
        ctx!.stroke();
      }

      // pulses
      for (const p of pulses) {
        p.d += p.speed * dt;
        if (p.d - p.tail > p.t.total) {
          const end = p.t.pts[p.t.pts.length - 1];
          burst(end.x, end.y, 7);
          p.d = -rand(0, 300);
          p.speed = rand(90, 220);
        }
        const steps = 14;
        for (let i = 0; i < steps; i++) {
          const d0 = p.d - (p.tail * i) / steps;
          const d1 = p.d - (p.tail * (i + 1)) / steps;
          if (d0 < 0 || d1 > p.t.total) continue;
          const a = pointAt(p.t, Math.min(Math.max(d0, 0), p.t.total));
          const b = pointAt(p.t, Math.min(Math.max(d1, 0), p.t.total));
          ctx!.strokeStyle = `rgba(${accent},${(1 - i / steps) * (light ? 0.75 : 0.7)})`;
          ctx!.lineWidth = 2.2 - i * 0.1;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.stroke();
        }
        if (p.d >= 0 && p.d <= p.t.total) {
          const h = pointAt(p.t, p.d);
          const g = ctx!.createRadialGradient(h.x, h.y, 0, h.x, h.y, 14);
          g.addColorStop(0, `rgba(${accent},0.9)`);
          g.addColorStop(1, `rgba(${accent},0)`);
          ctx!.fillStyle = g;
          ctx!.fillRect(h.x - 14, h.y - 14, 28, 28);
        }
      }

      // sparks
      sparks = sparks.filter((s) => s.life < s.max);
      for (const s of sparks) {
        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.96;
        s.vy *= 0.96;
        const k = 1 - s.life / s.max;
        ctx!.strokeStyle = `rgba(${accent},${k})`;
        ctx!.lineWidth = 1.6;
        ctx!.beginPath();
        ctx!.moveTo(s.x, s.y);
        ctx!.lineTo(s.x - s.vx * 0.05, s.y - s.vy * 0.05);
        ctx!.stroke();
      }
      ctx!.restore();

      // cursor glow (screen space)
      if (mouse.x > 0) {
        const g = ctx!.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
        g.addColorStop(0, `rgba(${accent},${light ? 0.14 : 0.12})`);
        g.addColorStop(1, `rgba(${accent},0)`);
        ctx!.fillStyle = g;
        ctx!.fillRect(mouse.x - 220, mouse.y - 220, 440, 440);
      }
    }

    readTheme();
    build();
    let last = performance.now();
    let raf = 0;
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(now, reduce ? 0 : dt);
    }
    raf = requestAnimationFrame(frame);

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onClick = (e: PointerEvent) => {
      if (!reduce) burst(e.clientX, e.clientY + window.scrollY * 0.18, 14);
    };
    const onScroll = () => (scrollY = window.scrollY);
    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(build, 200);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(readTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10"
    />
  );
}
