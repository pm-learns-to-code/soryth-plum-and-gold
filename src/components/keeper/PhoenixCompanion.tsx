import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import perched from "@/assets/phoenix_perched.webp.asset.json";
import glide from "@/assets/phoenix_glide.webp.asset.json";
import rise from "@/assets/phoenix_rise.webp.asset.json";
import dive from "@/assets/phoenix_dive.webp.asset.json";

type Pose = "perched" | "glide" | "rise" | "dive";
const POSES: Record<Pose, string> = { perched: perched.url, glide: glide.url, rise: rise.url, dive: dive.url };

/** One stop of the phoenix's journey: where it sits, how it poses and what it says. x/y are viewport %. */
type Stop = { pose: Pose; x: number; y: number; w: number; flip?: boolean; tilt?: number; say: string; side?: "l" | "r" };
const JOURNEY: Record<string, Stop | null> = {
  top: null, origin: null, contact: null,
  about:     { pose: "perched", x: 84, y: 70, w: 16, say: "Every flight starts with one question.", side: "l" },
  hello:     { pose: "glide",   x: 12, y: 62, w: 20, say: "Meet the two behind the fire.", side: "r" },
  leaks:     { pose: "dive",    x: 82, y: 72, w: 24, say: "First, we hunt the leaks.", side: "l" },
  fix:       { pose: "perched", x: 12, y: 70, w: 15, flip: true, say: "Then we fix them — together.", side: "r" },
  framework: { pose: "glide",   x: 84, y: 22, w: 20, say: "Five stages. One flight path.", side: "l" },
  divisions: { pose: "rise",    x: 88, y: 55, w: 18, say: "Six divisions. One wingspan.", side: "l" },
  askproof:  { pose: "perched", x: 14, y: 72, w: 15, flip: true, say: "Fair question…", side: "r" },
  proof:     { pose: "dive",    x: 90, y: 80, w: 16, say: "Here's what we found.", side: "l" },
  rupee:     { pose: "glide",   x: 50, y: 20, w: 22, say: "", side: "r" },
  measure:   { pose: "perched", x: 86, y: 70, w: 14, say: "Now it's measurable.", side: "l" },
  cards:     { pose: "perched", x: 90, y: 74, w: 12, say: "", side: "l" },
  pricing:   { pose: "rise",    x: 93, y: 24, w: 11, say: "Choose your flight.", side: "l" },
  faqs:      { pose: "perched", x: 88, y: 72, w: 13, say: "Ask me anything.", side: "l" },
};

export function PhoenixCompanion() {
  const still = useReducedMotion();
  const [key, setKey] = useState<string>("top");
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-phoenix]"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setKey((e.target as HTMLElement).dataset["phoenix"] ?? "top"); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const stop = JOURNEY[key] ?? null;
  const fly = still ? { duration: 0 } : { type: "spring" as const, stiffness: 38, damping: 14, mass: 1.2 };

  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden md:block" aria-hidden>
      <motion.div
        className="absolute"
        initial={false}
        animate={stop
          ? { left: `${stop.x}%`, top: `${stop.y}%`, width: `${stop.w}vw`, opacity: 1, rotate: stop.tilt ?? 0 }
          : { left: "50%", top: "-30%", width: "18vw", opacity: 0, rotate: -10 }}
        transition={fly}
        style={{ x: "-50%", y: "-50%" }}
      >
        <div className={still ? "" : "animate-[phoenix-float_5s_ease-in-out_infinite]"}>
          <AnimatePresence mode="popLayout" initial={false}>
            {stop && (
              <motion.img key={stop.pose + (stop.flip ? "f" : "")} src={POSES[stop.pose]} alt=""
                initial={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
                transition={{ duration: 0.6 }}
                className="w-full drop-shadow-[0_10px_30px_color-mix(in_oklab,var(--gold)_35%,transparent)]"
                style={{ scaleX: stop.flip ? -1 : 1 }} draggable={false} />
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          {stop?.say && (
            <motion.p key={key}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className={`absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full whitespace-nowrap rounded-full border border-current bg-obsidian px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-gold`}>
              {stop.say}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
