import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import fly from "@/assets/phoenix_fly_alpha.webm.asset.json";
import glide from "@/assets/phoenix_glide.webp.asset.json";

/** The phoenix in flight: a transparent wing-beat loop. Falls back to the still glide pose where
 *  transparent video isn't supported (Safari) or motion is reduced. Faces right; pass flip to face left. */
export function LivePhoenix({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  const still = useReducedMotion();
  const [alphaOk, setAlphaOk] = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent;
    setAlphaOk(!(/Safari/.test(ua) && !/Chrome|Chromium|Android/.test(ua)));
  }, []);
  const style = { transform: flip ? "scaleX(-1)" : undefined };
  if (still || !alphaOk)
    return <img src={glide.url} alt="" draggable={false} style={style}
      className={`${className} ${still ? "" : "animate-[phoenix-flap_0.9s_ease-in-out_infinite]"}`} />;
  return <video src={fly.url} poster={glide.url} autoPlay muted loop playsInline style={style} className={className} />;
}
