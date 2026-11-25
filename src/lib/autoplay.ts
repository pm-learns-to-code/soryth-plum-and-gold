/** Makes muted loops play reliably on phones/tablets: retries play() (iOS can refuse autoplay,
 *  e.g. in Low Power Mode) on first touch, and pauses the video while it is off-screen. */
export function autoplayRef(rate = 1) {
  return (v: HTMLVideoElement | null) => {
    if (!v || v.dataset["ap"]) return;
    v.dataset["ap"] = "1";
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.playbackRate = rate;
    const tryPlay = () => { v.playbackRate = rate; void v.play().catch(() => {}); };
    const kick = () => { tryPlay(); window.removeEventListener("touchstart", kick); window.removeEventListener("scroll", kick); };
    window.addEventListener("touchstart", kick, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    new IntersectionObserver(([e]) => { if (e?.isIntersecting) tryPlay(); else v.pause(); }, { rootMargin: "200px" }).observe(v);
  };
}

/** Every iOS/iPadOS browser (including Chrome on iPhone) uses Safari's engine, which can't show transparent WebM. */
export function isAppleWebKit() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return ios || (/Safari/.test(ua) && !/Chrome|Chromium|Edg|Android|Firefox/.test(ua));
}
