/** Makes muted loops play reliably on phones/tablets: retries play() (iOS can refuse autoplay,
 *  e.g. in Low Power Mode) on first touch, and pauses the video while it is off-screen. */
export function autoplayRef(rate = 1) {
  return (v: HTMLVideoElement | null) => {
    if (!v || v.dataset["ap"]) return;
    v.dataset["ap"] = "1";
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.playbackRate = rate;
    // iOS reads these as attributes, and React doesn't write `muted` to the DOM
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
    let visible = true;
    const tryPlay = () => { if (!visible || !v.paused) return; v.playbackRate = rate; void v.play().catch(() => {}); };
    // keep retrying on real taps until playback actually starts (Low Power Mode / data saver block autoplay
    // until a gesture; scroll alone is not a gesture, so it must not cancel the tap listeners)
    const evs = ["touchend", "click", "pointerup", "keydown"] as const;
    const kick = () => tryPlay();
    evs.forEach((e) => window.addEventListener(e, kick, { passive: true }));
    window.addEventListener("scroll", kick, { passive: true });
    v.addEventListener("playing", () => { evs.forEach((e) => window.removeEventListener(e, kick)); window.removeEventListener("scroll", kick); }, { once: true });
    v.addEventListener("loadeddata", tryPlay);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) tryPlay(); });
    new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; if (visible) tryPlay(); else v.pause(); }, { rootMargin: "200px" }).observe(v);
  };
}

/** Every iOS/iPadOS browser (including Chrome on iPhone) uses Safari's engine, which can't show transparent WebM. */
export function isAppleWebKit() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return ios || (/Safari/.test(ua) && !/Chrome|Chromium|Edg|Android|Firefox/.test(ua));
}
