import { useEffect, useRef } from "react";

/** Rising phoenix embers on a 2D canvas. `intensity` 0..1 is read every frame. */
export function Embers({ intensity, className = "" }: { intensity: { current: number }; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!; const ctx = c.getContext("2d")!;
    let raf = 0, w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); window.addEventListener("resize", resize);
    type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number };
    const ps: P[] = [];
    const tick = () => {
      const k = intensity.current;
      const spawn = Math.floor(k * 6);
      for (let i = 0; i < spawn && ps.length < 500; i++)
        ps.push({ x: Math.random() * w, y: h + 10, vx: (Math.random() - 0.5) * 0.6, vy: -(1 + Math.random() * 2.5) * (0.6 + k), life: 0, max: 120 + Math.random() * 160, r: 0.6 + Math.random() * 2.2 });
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]!;
        p.life++; p.x += p.vx + Math.sin((p.life + i) * 0.05) * 0.4; p.y += p.vy;
        const a = 1 - p.life / p.max;
        if (a <= 0 || p.y < -10) { ps.splice(i, 1); continue; }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(246,226,180,${a})`); g.addColorStop(0.4, `rgba(214,173,99,${a * 0.6})`); g.addColorStop(1, "rgba(120,50,90,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [intensity]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none h-full w-full ${className}`} />;
}

/** Hook: maps an element's scroll progress to ember intensity with a bell curve. */
export { useEmberScroll } from "./useEmberScroll";
