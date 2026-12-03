"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { GlossaryTerm } from "@/content/content";
import { DEMO_EVENT } from "./IpsativeDemo";

/**
 * Body text whose glossary terms open a short definition right below it,
 * with an example and, when `see` is given, a shortcut that runs the concept in the demo.
 */
export function GlossaryText({ body, terms, see, close }: { body: string; terms: GlossaryTerm[]; see?: string; close: string }) {
  const [open, setOpen] = useState<GlossaryTerm["id"] | null>(null);
  const panelId = useId();
  const triggers = useRef<Partial<Record<GlossaryTerm["id"], HTMLButtonElement | null>>>({});
  const term = terms.find((t) => t.id === open);

  const shut = () => {
    if (open) triggers.current[open]?.focus();
    setOpen(null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && shut();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  // Split the body at each term, in order of appearance.
  const parts: (string | GlossaryTerm)[] = [];
  let rest = body;
  for (const t of [...terms].sort((a, b) => body.indexOf(a.text) - body.indexOf(b.text))) {
    const i = rest.indexOf(t.text);
    if (i < 0) continue;
    parts.push(rest.slice(0, i), t);
    rest = rest.slice(i + t.text.length);
  }
  parts.push(rest);

  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <Fragment key={i}>{p}</Fragment>
        ) : (
          <button
            key={p.id}
            ref={(el) => {
              triggers.current[p.id] = el;
            }}
            type="button"
            aria-expanded={open === p.id}
            aria-controls={panelId}
            onClick={() => setOpen(open === p.id ? null : p.id)}
            className="cursor-help rounded-sm font-medium text-fg underline decoration-accent decoration-dotted decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-expanded:text-accent aria-expanded:decoration-solid"
          >
            {p.text}
          </button>
        ),
      )}
      <span id={panelId} role="region" aria-label={term?.title} hidden={!term} className="mt-3 block max-w-[65ch] rounded-r-md border-l-4 border-accent bg-surface p-4">
        {term && (
          <>
            <span className="block font-bold text-fg">{term.title}</span>
            <span className="mt-1 block text-fg">{term.def}</span>
            <span className="mt-2 block text-sm">{term.example}</span>
            <span className="mt-3 flex flex-wrap items-center gap-3">
              {see && (
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: term.id }))}
                  className="rounded-md border border-accent px-3 py-1 text-sm font-bold text-accent transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {see}
                </button>
              )}
              <button type="button" onClick={shut} className="rounded-sm text-sm underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                {close}
              </button>
            </span>
          </>
        )}
      </span>
    </>
  );
}
