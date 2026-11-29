"use client";

import { useEffect, useMemo, useState } from "react";
import { normalizeIpsative } from "@/lib/ipsative";
import type { IpsativeDemoCopy } from "@/content/content";

/** Fired by the glossary to open the demo on a concept: "aq" (acquiescence bias) or "ips" (ipsative scores). */
export const DEMO_EVENT = "ipsative-demo";
export type DemoConcept = "aq" | "ips";

const SCALE = [1, 2, 3, 4, 5];
const btn = "rounded-md border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type Event = "idle" | "style" | "ips";

/**
 * Reduced version of the PsiEncontra detailed mode: one Likert answer per approach,
 * raw mean next to the ipsative score, and a "+1 to everything" switch that shows
 * the ipsative profile ignoring the respondent's overall level of agreement.
 */
export function IpsativeDemo({ copy }: { copy: IpsativeDemoCopy }) {
  const example = useMemo(() => Object.fromEntries(copy.dims.map((d) => [d.key, d.example])), [copy.dims]);
  const [base, setBase] = useState<Record<string, number>>(example);
  const [shifted, setShifted] = useState(false);
  const [event, setEvent] = useState<Event>("idle");
  const [flash, setFlash] = useState(false);

  const answers: Record<string, number> = {};
  const clamped: string[] = [];
  for (const d of copy.dims) {
    const v = base[d.key] + (shifted ? 1 : 0);
    if (v > 5) clamped.push(d.label);
    answers[d.key] = Math.min(v, 5);
  }
  const scores = normalizeIpsative(Object.fromEntries(copy.dims.map((d) => [d.key, [answers[d.key]]])));
  const values = Object.values(scores);
  const flat = new Set(values).size === 1;
  const mean = values.length ? copy.dims.reduce((s, d) => s + answers[d.key], 0) / copy.dims.length : 0;
  const fmt = (n: number) => n.toLocaleString(copy.numberLocale, { minimumFractionDigits: 1, maximumFractionDigits: 2 });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onDemo = (e: globalThis.Event) => {
      const concept = (e as CustomEvent<DemoConcept>).detail;
      clearTimeout(timer);
      setBase(example);
      setShifted(false);
      setFlash(false);
      if (concept === "aq") {
        setEvent("idle");
        // Let the reader see the starting point before the +1 is applied.
        timer = setTimeout(() => {
          setShifted(true);
          setEvent("style");
        }, 700);
      } else {
        setEvent("ips");
        setFlash(true);
        timer = setTimeout(() => setFlash(false), 2400);
      }
    };
    window.addEventListener(DEMO_EVENT, onDemo);
    return () => {
      window.removeEventListener(DEMO_EVENT, onDemo);
      clearTimeout(timer);
    };
  }, [example]);

  const m = copy.messages;
  let message = m.idle;
  if (flat) message = m.flat;
  else if (event === "style" && clamped.length)
    message = (clamped.length === 1 ? m.ceilingOne : m.ceilingMany).replace("{names}", clamped.join(` ${copy.and} `));
  else if (event === "style") message = shifted ? m.shifted : m.unshifted;
  else if (event === "ips") message = m.ips.replace("{mean}", fmt(mean));

  const answer = (key: string, value: number) => {
    // Editing an answer makes the answers on screen the new baseline.
    setBase({ ...answers, [key]: value });
    setShifted(false);
    setEvent("idle");
  };

  return (
    <div className="grid gap-5 p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-bold">{copy.title}</p>
        <p className="text-sm text-muted">{copy.note}</p>
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-2 w-3 rounded-full bg-muted/50" />{copy.rawLegend}</span>
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-2 w-3 rounded-full bg-accent" />{copy.ipsLegend}</span>
      </p>

      <ul className="grid gap-4">
        {copy.dims.map((d) => {
          const rank = 1 + values.filter((v) => v > scores[d.key]).length;
          return (
            <li key={d.key} className="grid items-center gap-x-4 gap-y-2 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.25fr)]">
              <p id={`ips-${d.key}`} className="flex items-center gap-2 font-bold">
                <span className={`inline-grid h-6 min-w-6 place-items-center rounded-full px-1 text-xs font-black tabular-nums ${rank === 1 && !flat ? "bg-accent text-white [[data-theme=dark]_&]:text-[#04212b]" : "bg-surface-2 text-muted"}`}>
                  {copy.rankFormat.replace("{n}", String(rank))}
                </span>
                {d.label}
              </p>
              <div role="radiogroup" aria-labelledby={`ips-${d.key}`} className="grid grid-cols-5 overflow-hidden rounded-md border border-line">
                {SCALE.map((n) => (
                  <label
                    key={n}
                    className="relative grid min-h-10 cursor-pointer place-items-center border-l border-line font-bold text-muted tabular-nums first:border-l-0 hover:text-accent has-checked:bg-accent has-checked:text-white has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-accent [[data-theme=dark]_&]:has-checked:text-[#04212b]"
                  >
                    <input
                      type="radio"
                      name={`ips-${d.key}`}
                      value={n}
                      checked={answers[d.key] === n}
                      onChange={() => answer(d.key, n)}
                      className="absolute inset-0 m-0 cursor-pointer opacity-0"
                    />
                    {n}
                  </label>
                ))}
              </div>
              <div className="grid gap-1 text-xs">
                <Bar label={copy.rawShort} value={fmt(answers[d.key])} pct={((answers[d.key] - 1) / 4) * 100} tone="raw" />
                <Bar label={copy.ipsShort} value={String(scores[d.key])} pct={scores[d.key]} tone="ips" flash={flash} />
              </div>
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="min-h-[3lh] max-w-[65ch] leading-relaxed sm:min-h-[2lh]">{message}</p>

      <div className="flex flex-wrap gap-2 border-t border-line pt-4">
        <button
          type="button"
          aria-pressed={shifted}
          onClick={() => {
            setShifted(!shifted);
            setEvent("style");
          }}
          className={`${btn} border-accent font-bold text-accent hover:bg-accent-soft aria-pressed:bg-accent aria-pressed:text-white [[data-theme=dark]_&]:aria-pressed:text-[#04212b]`}
        >
          {shifted ? copy.styleOff : copy.styleOn}
        </button>
        <button
          type="button"
          onClick={() => {
            setBase(Object.fromEntries(copy.dims.map((d) => [d.key, 3])));
            setShifted(false);
            setEvent("idle");
          }}
          className={`${btn} border-line font-medium hover:border-accent hover:text-accent`}
        >
          {copy.flat}
        </button>
        <button
          type="button"
          onClick={() => {
            setBase(example);
            setShifted(false);
            setEvent("idle");
          }}
          className={`${btn} border-line font-medium hover:border-accent hover:text-accent`}
        >
          {copy.reset}
        </button>
      </div>
    </div>
  );
}

function Bar({ label, value, pct, tone, flash }: { label: string; value: string; pct: number; tone: "raw" | "ips"; flash?: boolean }) {
  return (
    <div className={`grid grid-cols-[4.75rem_minmax(0,1fr)_2.5rem] items-center gap-2 ${tone === "ips" ? "font-bold text-fg" : "text-muted"}`}>
      <span>{label}</span>
      <span className={`h-2.5 overflow-hidden rounded-full bg-surface-2 transition-shadow duration-300 ${flash ? "ring-4 ring-accent-soft" : ""}`}>
        <span
          className={`block h-full rounded-full transition-[width] duration-300 ease-out motion-reduce:transition-none ${tone === "ips" ? "bg-accent" : "bg-muted/50"}`}
          style={{ width: `${pct}%` }}
        />
      </span>
      <span className="text-right tabular-nums">{value}</span>
    </div>
  );
}
