import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import fly from "@/assets/phoenix_fly_alpha.webm.asset.json";
import flyAnim from "@/assets/phoenix_fly_anim.webp.asset.json";
import glide from "@/assets/phoenix_glide.webp.asset.json";

/** The phoenix in flight: a transparent wing-beat loop, slowed for a graceful rhythm. Chrome/Firefox
 *  play a transparent video; Safari (no transparent video) gets the same loop as an animated image. */
export function LivePhoenix({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  const still = useReducedMotion();
  const [safari, setSafari] = useState<boolean | null>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    setSafari(/Safari/.test(ua) && !/Chrome|Chromium|CriOS|Android/.test(ua));
  }, []);
  const style = { transform: flip ? "scaleX(-1)" : undefined };
  if (still) return <img src={glide.url} alt="" draggable={false} style={style} className={className} />;
  if (safari !== false)
    return <img src={safari ? flyAnim.url : glide.url} alt="" draggable={false} style={style} className={className} />;
  return <video src={fly.url} poster={glide.url} autoPlay muted loop playsInline style={style} className={className}
    ref={(v) => { if (v) v.playbackRate = 0.75; }} />;
}
