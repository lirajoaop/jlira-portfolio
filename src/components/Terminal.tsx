"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { TerminalCopy } from "@/content/content";

/**
 * Mini terminal that drives the real page: `cd` scrolls to a section, `theme` switches the theme,
 * `email` copies the address. It does not repeat the site's content.
 * Opens from the hero band button, Ctrl+K or Ctrl+'. Suggested commands make it usable on touch.
 */

type Entry = { id: number; cmd?: string; cwd: string; out: ReactNode };
type Run = (cmd: string) => void;

const PROMPT_HOME = "~";
const TYPE_MS = 28;

const fold = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\/+$/, "");

function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return row[b.length];
}

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Renders copy where `{name}` becomes bold text and `` `cmd` `` becomes a tappable command. */
function Rich({ text, name, run }: { text: string; name?: string; run: Run }) {
  const parts = text.split(/(`[^`]+`|\{name\})/);
  return (
    <>
      {parts.map((p, i) => {
        if (p === "{name}") return <b key={i} className="font-bold text-fg">{name}</b>;
        if (p.startsWith("`") && p.endsWith("`")) {
          const cmd = p.slice(1, -1).replace("{name}", name ?? "");
          return <CmdLink key={i} cmd={cmd} run={run} />;
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

function CmdLink({ cmd, run }: { cmd: string; run: Run }) {
  return (
    <button type="button" onClick={() => run(cmd)} className="rounded bg-surface-2 px-1.5 font-mono text-[13.5px] text-fg transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">
      {cmd}
    </button>
  );
}

type Props = {
  t: TerminalCopy;
  projects: { slug: string; name: string }[];
  person: { name: string; email: string; cv: string };
};

export function Terminal({ t, projects, person }: Props) {

  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [cwd, setCwd] = useState(PROMPT_HOME);
  const [chips, setChips] = useState<string[]>([]);
  const [value, setValue] = useState("");

  const cwdRef = useRef(cwd);
  cwdRef.current = cwd;
  const nextId = useRef(0);
  const history = useRef<string[]>([]);
  const histPos = useRef(0);
  const typing = useRef<number | null>(null);
  const started = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const dirOf = useCallback((id: string) => t.dirs.find((d) => d.id === id)?.dir ?? id, [t.dirs]);
  const sectionDir = t.dirs.find((d) => d.id === "projetos")?.dir ?? "projetos";
  const inProjects = () => cwdRef.current === `${PROMPT_HOME}/${sectionDir}`;
  const firstSlug = projects[0]?.slug ?? "";

  const print = useCallback((out: ReactNode, cmd?: string, at?: string) => {
    setEntries((e) => [...e, { id: nextId.current++, cmd, cwd: at ?? cwdRef.current, out }]);
  }, []);

  const moveTo = (p: string) => {
    cwdRef.current = p;
    setCwd(p);
  };

  /** Scrolls to an element and briefly tints its section, so the visitor sees what the command did. */
  const goTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const reduce = reducedMotion();
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    const section = el.closest("section");
    if (section && !reduce) {
      section.classList.remove("term-hit");
      void section.offsetWidth;
      section.classList.add("term-hit");
      section.addEventListener("animationend", () => section.classList.remove("term-hit"), { once: true });
    }
  };

  const setTheme = (want?: "light" | "dark") => {
    const el = document.documentElement;
    const next = want ?? (el.dataset.theme === "dark" ? "light" : "dark");
    el.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    return next;
  };

  const findSection = (arg: string) => {
    const a = fold(arg);
    return t.dirs.find((d) => fold(d.dir) === a || fold(d.id) === a);
  };

  const commandNames = ["help", "ls", "cd", "whoami", "open", "theme", "email", "cv", "clear"] as const;
  type Name = (typeof commandNames)[number] | "sudo";

  // Each command returns its output and the chips to suggest next.
  function exec(name: Name, arg: string, run: Run): { out: ReactNode; next: string[] } | null {
    const m = t.msg;
    switch (name) {
      case "help":
        return {
          out: (
            <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-1">
              {commandNames.map((c) => (
                <Fragment key={c}>
                  <dt>
                    <CmdLink cmd={c} run={run} />
                    {c === "cd" && <span className="font-mono text-[13px]"> {t.args.section}</span>}
                    {c === "open" && <span className="font-mono text-[13px]"> {t.args.project}</span>}
                  </dt>
                  <dd>{t.help[c]}</dd>
                </Fragment>
              ))}
            </dl>
          ),
          next: ["ls", "whoami", `open ${firstSlug}`],
        };
      case "ls":
        if (inProjects())
          return {
            out: (
              <ul className="grid gap-0.5">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <CmdLink cmd={`open ${p.slug}`} run={run} /> <span>{p.name}</span>
                  </li>
                ))}
              </ul>
            ),
            next: [...projects.map((p) => `open ${p.slug}`), "cd .."],
          };
        return {
          out: (
            <ul className="flex flex-wrap gap-x-4 gap-y-0.5">
              {t.dirs.map((d) => (
                <li key={d.id}>
                  <button type="button" onClick={() => run(`cd ${d.dir}`)} className="font-bold text-fg hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">
                    {d.dir}/
                  </button>
                </li>
              ))}
            </ul>
          ),
          next: [`cd ${dirOf("projetos")}`, `cd ${dirOf("stack")}`, `cd ${dirOf("contato")}`],
        };
      case "cd": {
        if (!arg || arg === "~" || arg === ".." || arg === "/") {
          moveTo(PROMPT_HOME);
          goTo("top");
          return { out: m.top, next: ["ls", "whoami"] };
        }
        const d = findSection(arg);
        if (!d) return { out: <Rich text={m.noSection} name={arg} run={run} />, next: ["ls"] };
        moveTo(`${PROMPT_HOME}/${d.dir}`);
        goTo(d.id);
        return { out: null, next: d.id === "projetos" ? ["ls", `open ${firstSlug}`] : d.id === "contato" ? ["email", "cv"] : ["ls", "cd ..", "email"] };
      }
      case "whoami":
        return {
          out: t.whoami.map((line, i) => (
            <p key={i}>
              <Rich text={line} name={person.name} run={run} />
            </p>
          )),
          next: [`cd ${dirOf("sobre")}`, `open ${firstSlug}`, "cv"],
        };
      case "open": {
        const p = projects.find((x) => fold(x.slug) === fold(arg) || fold(x.name) === fold(arg));
        if (!p)
          return {
            out: (
              <p className="flex flex-wrap items-center gap-1.5">
                {m.projects}
                {projects.map((x) => (
                  <CmdLink key={x.slug} cmd={`open ${x.slug}`} run={run} />
                ))}
              </p>
            ),
            next: projects.map((x) => `open ${x.slug}`),
          };
        moveTo(`${PROMPT_HOME}/${sectionDir}`);
        goTo(p.slug);
        return { out: <Rich text={m.opening} name={p.name} run={run} />, next: [...projects.filter((x) => x !== p).map((x) => `open ${x.slug}`), `cd ${dirOf("stack")}`, "email"] };
      }
      case "theme": {
        const a = fold(arg);
        const next = setTheme(a === "light" || a === "dark" ? a : undefined);
        return { out: <Rich text={m.theme} name={next === "dark" ? m.dark : m.light} run={run} />, next: ["theme", "ls"] };
      }
      case "email": {
        const done = (ok: boolean) => print(ok ? m.copied : m.copyFailed);
        try {
          navigator.clipboard.writeText(person.email).then(() => done(true), () => done(false));
        } catch {
          done(false);
        }
        return { out: <b className="font-bold break-all text-fg select-all">{person.email}</b>, next: ["cv", `cd ${dirOf("contato")}`] };
      }
      case "cv":
        return {
          out: (
            <p>
              {m.cv}{" "}
              <a href={person.cv} download className="font-medium text-accent underline underline-offset-4">
                {person.cv.slice(1)}
              </a>
            </p>
          ),
          next: ["email", "whoami"],
        };
      case "clear":
        setEntries([]);
        return null;
      case "sudo":
        return { out: <Rich text={m.sudo} run={run} />, next: ["email"] };
    }
  }

  const runRef = useRef<Run>(() => {});
  const run: Run = (raw) => runRef.current(raw);

  runRef.current = (raw: string) => {
    const line = raw.trim();
    if (!line) return;
    history.current.push(line);
    histPos.current = history.current.length;
    const at = cwdRef.current;
    const [head, ...rest] = line.split(/\s+/);
    let name = fold(head);
    let arg = rest.join(" ");
    // Portuguese aliases and bare folder names ("projetos" works like "cd projetos").
    if (name === "ajuda") name = "help";
    if (name === "tema") name = "theme";
    if (!(commandNames as readonly string[]).includes(name) && name !== "sudo" && !arg && findSection(name)) {
      arg = name;
      name = "cd";
    }
    if (!(commandNames as readonly string[]).includes(name) && name !== "sudo") {
      const best = [...commandNames].sort((a, b) => distance(name, a) - distance(name, b))[0];
      const close = distance(name, best) <= 2;
      print(
        <p>
          <Rich text={t.msg.notFound} name={head} run={run} /> {close && <Rich text={t.msg.didYouMean} name={best} run={run} />} <Rich text={t.msg.typeHelp} run={run} />
        </p>,
        line,
        at,
      );
      setChips(close ? [best, "help"] : ["help", "ls"]);
      return;
    }
    const res = exec(name as Name, arg, run);
    if (!res) {
      setChips(["help", "ls"]);
      return;
    }
    print(res.out, line, at);
    setChips(res.next);
  };

  /** Chips type the command into the line before running it, so touch visitors learn what to type. */
  const typeAndRun = (cmd: string) => {
    if (typing.current !== null) return;
    if (reducedMotion()) {
      setValue("");
      run(cmd);
      return;
    }
    let i = 0;
    typing.current = window.setInterval(() => {
      i++;
      setValue(cmd.slice(0, i));
      if (i >= cmd.length) {
        window.clearInterval(typing.current!);
        typing.current = window.setTimeout(() => {
          typing.current = null;
          setValue("");
          run(cmd);
        }, 120);
      }
    }, TYPE_MS);
  };

  const show = useCallback(() => {
    setOpen(true);
    if (!started.current) {
      started.current = true;
      setEntries([{ id: nextId.current++, cwd: PROMPT_HOME, out: null }]);
      setChips(["help", "ls", "whoami", `open ${firstSlug}`, "theme", "email"]);
    }
  }, [firstSlug]);

  const hide = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  // Shortcuts: Ctrl+K and Ctrl+' (also the backtick key, which sits there on US layouts).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const quote = e.key === "'" || e.key === "`" || e.code === "Backquote" || e.code === "Quote";
      const k = e.key.toLowerCase() === "k";
      if (!quote && !k) return;
      e.preventDefault();
      if (!open) show();
      else if (quote) hide();
      else inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, show, hide]);

  // Focus the line when the panel opens, except on touch, where it would pop the keyboard over the page.
  useEffect(() => {
    if (open && !matchMedia("(pointer: coarse)").matches) inputRef.current?.focus();
  }, [open]);

  // Keep the newest output in view.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  // The prompt's path follows the section in view, so the terminal knows where the visitor is.
  useEffect(() => {
    if (!open || !("IntersectionObserver" in window)) return;
    const targets = [document.getElementById("top"), ...t.dirs.map((d) => document.getElementById(d.id))].filter((x): x is HTMLElement => !!x);
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          moveTo(id === "top" ? PROMPT_HOME : `${PROMPT_HOME}/${dirOf(id)}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [open, t.dirs, dirOf]);

  useEffect(
    () => () => {
      if (typing.current !== null) window.clearInterval(typing.current);
    },
    [],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      histPos.current = Math.max(0, histPos.current - 1);
      setValue(h[histPos.current]);
    } else if (e.key === "ArrowDown" && h.length) {
      e.preventDefault();
      histPos.current = Math.min(h.length, histPos.current + 1);
      setValue(h[histPos.current] ?? "");
    } else if (e.key === "Tab" && value.trim()) {
      const [cmd, ...rest] = value.split(" ");
      const hasArg = rest.length > 0;
      const partial = fold(hasArg ? rest.join(" ") : cmd);
      const pool: string[] = !hasArg
        ? [...commandNames]
        : fold(cmd) === "cd"
          ? t.dirs.map((d) => d.dir)
          : fold(cmd) === "open"
            ? projects.map((p) => p.slug)
            : fold(cmd) === "theme"
              ? ["light", "dark"]
              : [];
      const hits = pool.filter((p) => fold(p).startsWith(partial));
      if (!hits.length) return;
      e.preventDefault();
      if (hits.length === 1) setValue(hasArg ? `${cmd} ${hits[0]}` : `${hits[0]} `);
      else print(<p className="flex flex-wrap gap-1.5">{hits.map((x) => <CmdLink key={x} cmd={hasArg ? `${cmd} ${x}` : x} run={run} />)}</p>);
    }
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? hide() : show())}
        aria-expanded={open}
        aria-controls="terminal"
        aria-label={t.button}
        title={`${t.button} (Ctrl+K)`}
        className="grid h-9 min-w-9 place-items-center rounded-md border border-band-ink/60 px-2 text-sm font-medium transition-colors hover:bg-band-ink hover:text-band focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-band-ink aria-expanded:bg-band-ink aria-expanded:text-band sm:px-2.5"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4 sm:hidden">
          <path d="m5 7 5 5-5 5M12 17h7" />
        </svg>
        <span className="hidden sm:inline">{t.button}</span>
      </button>

      {open && (
        <div
          ref={panelRef}
          id="terminal"
          role="dialog"
          aria-labelledby="terminal-title"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              hide();
            }
          }}
          className="term-in fixed inset-x-0 bottom-0 z-40 flex max-h-[62vh] flex-col overflow-hidden rounded-t-2xl border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] text-fg shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-h-[min(70vh,32rem)] sm:w-[min(35rem,calc(100vw-2rem))] sm:rounded-xl sm:border sm:pb-0"
        >
          <div className="flex flex-none items-center justify-between gap-3 bg-band py-2 pr-2 pl-3.5 text-band-ink">
            <p className="flex min-w-0 items-baseline gap-2">
              <strong id="terminal-title" className="text-sm font-bold">{t.button}</strong>
              <span className="truncate text-[13px] opacity-85">{cwd}</span>
            </p>
            <button type="button" onClick={hide} aria-label={t.close} title={`${t.close} (Esc)`} className="grid size-8 place-items-center rounded-md hover:bg-band-ink/20 focus-visible:outline-2 focus-visible:outline-band-ink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="size-4">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div ref={logRef} role="log" aria-live="polite" className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3.5 pt-3 pb-1 text-[15px] leading-relaxed text-muted">
            {entries.map((e) => (
              <div key={e.id}>
                {e.cmd !== undefined && (
                  <p className="font-mono text-sm break-words text-fg">
                    <span className="font-medium text-accent">{e.cwd} $</span> {e.cmd}
                  </p>
                )}
                {e.cmd === undefined && e.out === null ? (
                  <p>
                    <Rich text={t.welcome} run={run} />
                  </p>
                ) : (
                  e.out
                )}
              </div>
            ))}
          </div>

          {chips.length > 0 && (
            <div role="group" aria-label={t.suggestions} className="flex flex-none flex-wrap gap-1.5 border-t border-line px-3.5 py-2 sm:flex-nowrap sm:overflow-x-auto sm:[scrollbar-width:none]">
              {chips.map((c) => (
                <button key={c} type="button" onClick={() => typeAndRun(c)} className="flex-none rounded-full border border-line bg-bg px-3 py-1.5 font-mono text-sm text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent sm:py-1 sm:text-[13px]">
                  {c}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const v = value;
              setValue("");
              run(v);
            }}
            className="flex flex-none items-center gap-2 border-t border-line px-3.5 pt-2.5 pb-3 font-mono text-sm focus-within:shadow-[inset_0_2px_0_var(--accent)]"
          >
            <label htmlFor="terminal-input" className="sr-only">
              {t.input}
            </label>
            <span aria-hidden className="flex-none font-medium text-accent">
              {cwd} $
            </span>
            <input
              ref={inputRef}
              id="terminal-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={t.placeholder}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="min-w-0 flex-1 bg-transparent py-1 text-fg caret-accent placeholder:text-muted focus:outline-none"
            />
          </form>
        </div>
      )}
    </>
  );
}
