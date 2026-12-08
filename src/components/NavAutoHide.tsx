"use client";

import { useEffect } from "react";

/** Below this, the bar always shows: the reader is still in the hero. */
const TOP_ZONE = 160;
/** Scroll steps smaller than this are ignored, so the bar does not flicker. */
const MIN_STEP = 8;

/**
 * Hides the floating nav (id = targetId) while the page scrolls down and brings it back on any scroll up.
 * It only sets `data-hidden`; globals.css moves the bar and keeps it on screen while the phone menu or
 * the terminal is open, or while it holds keyboard focus. Without JS the bar simply stays sticky.
 */
export function NavAutoHide({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const root = document.documentElement;
    // Clamp to the real scroll range: the iOS bounce past the bottom would read as a scroll up.
    const position = () => Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight));
    let last = position();
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = position();
      if (y < TOP_ZONE) {
        el.removeAttribute("data-hidden");
        last = y;
        return;
      }
      const step = y - last;
      if (Math.abs(step) < MIN_STEP) return;
      el.toggleAttribute("data-hidden", step > 0);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [targetId]);
  return null;
}
