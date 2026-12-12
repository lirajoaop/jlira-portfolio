"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { DEMO_EVENT } from "./IpsativeDemo";

type Shot = { src: string; srcDark?: string; alt: string; label: string };
type Box = { x: number; y: number; w: number; h: number };

type Extra = { label: string; badge: string; content: ReactNode };

/**
 * Screenshot switcher: the buttons pick which screen of the product is shown; the accent pill slides to the selected one.
 * `extra` adds a last tab with interactive content, which the glossary can open through DEMO_EVENT.
 */
export function ProjectGallery({ shots, label, extra }: { shots: Shot[]; label: string; extra?: Extra }) {
  const [active, setActive] = useState(0);
  const figure = useRef<HTMLElement>(null);
  const extraIndex = shots.length;
  const showExtra = extra && active === extraIndex;

  useEffect(() => {
    if (!extra) return;
    const open = () => {
      setActive(extraIndex);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      figure.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    window.addEventListener(DEMO_EVENT, open);
    return () => window.removeEventListener(DEMO_EVENT, open);
  }, [extra, extraIndex]);

  const tabs = [...shots.map((s) => ({ key: s.src, label: s.label, badge: "" })), ...(extra ? [{ key: "extra", label: extra.label, badge: extra.badge }] : [])];
  const [pill, setPill] = useState<Box | null>(null);
  const group = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useLayoutEffect(() => {
    const measure = () => {
      const b = buttons.current[active];
      if (b) setPill({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
    };
    measure();
    // Font loading and wrapping change the button sizes.
    const ro = new ResizeObserver(measure);
    if (group.current) ro.observe(group.current);
    return () => ro.disconnect();
  }, [active]);

  return (
    <figure ref={figure} className="mt-8 scroll-mt-6">
      <div ref={group} role="group" aria-label={label} className="relative flex flex-wrap gap-2">
        {pill && (
          <span
            aria-hidden
            className="absolute top-0 left-0 rounded-md bg-accent transition-[transform,width,height] duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translate(${pill.x}px, ${pill.y}px)`, width: pill.w, height: pill.h }}
          />
        )}
        {tabs.map((s, i) => (
          <button
            key={s.key}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`group/tab relative rounded-md border border-line px-3 py-1.5 text-sm font-medium text-fg transition-colors not-aria-pressed:hover:border-accent not-aria-pressed:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:text-white [[data-theme=dark]_&]:aria-pressed:text-[#04212b] ${pill ? "" : "aria-pressed:bg-accent"}`}
          >
            {s.label}
            {s.badge && (
              <span className="ml-1.5 rounded bg-accent-soft px-1.5 py-px text-xs font-bold text-accent group-aria-pressed/tab:bg-white/20 group-aria-pressed/tab:text-current">{s.badge}</span>
            )}
          </button>
        ))}
      </div>
      <div hidden={showExtra} className="relative mt-3 overflow-hidden rounded-md border border-line">
        {shots.map((s, i) => (
          <div
            key={s.src}
            aria-hidden={i !== active}
            className={`transition-opacity duration-200 motion-reduce:transition-none ${i === 0 ? "relative" : "absolute inset-0"} ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={s.src} alt={s.alt} width={1920} height={985} sizes="(min-width: 1152px) 850px, 100vw" className={s.srcDark ? "[[data-theme=dark]_&]:hidden" : ""} />
            {/* Same screen in the app's dark theme, shown while the site is dark. */}
            {s.srcDark && (
              <Image src={s.srcDark} alt={s.alt} width={1920} height={985} sizes="(min-width: 1152px) 850px, 100vw" className="hidden [[data-theme=dark]_&]:block" />
            )}
          </div>
        ))}
      </div>
      {extra && (
        <div hidden={!showExtra} className="mt-3 rounded-md border border-line bg-surface">
          {extra.content}
        </div>
      )}
    </figure>
  );
}
