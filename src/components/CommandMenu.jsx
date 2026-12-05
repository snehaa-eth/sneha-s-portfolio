"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { EMAIL, RESUME, GITHUB, LINKEDIN, NOTION } from "@/data/site";

const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const open = (url) => () => window.open(url, "_blank", "noopener");

export default function CommandMenu() {
  const [isOpen, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef(null);

  const items = useMemo(() => [
    { label: "Copy my email", hint: EMAIL, run: async () => {
      try { await navigator.clipboard.writeText(EMAIL); setToast("Email copied"); }
      catch { setToast(EMAIL); }
    } },
    { label: "Open my resume (PDF)", hint: "1 page", run: open(RESUME) },
    { label: "Case studies", hint: "Problem, build, tradeoff, result", run: go("cases") },
    { label: "Experience", hint: "Proof of Skill, StreamNFT", run: go("work") },
    { label: "Projects", hint: "AI, full-stack, web3", run: go("projects") },
    { label: "Full profile (Notion)", hint: "Everything in one page", run: open(NOTION) },
    { label: "GitHub", hint: "snehaa-eth", run: open(GITHUB) },
    { label: "LinkedIn", hint: "Snehaa Gupta", run: open(LINKEDIN) },
  ], []);

  const list = items.filter((it) => (it.label + " " + it.hint).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((v) => !v); }
      else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { if (isOpen) { setQ(""); setI(0); setTimeout(() => input.current?.focus(), 0); } }, [isOpen]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2200); return () => clearTimeout(t); }, [toast]);

  const run = (it) => { setOpen(false); it?.run(); };

  return (
    <>
      <button type="button" className="kbtn" onClick={() => setOpen(true)} aria-label="Open command menu">
        <span>Quick menu</span><kbd>⌘K</kbd>
      </button>
      {isOpen && (
        <div className="scrim" onClick={() => setOpen(false)}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Command menu"
            onClick={(e) => e.stopPropagation()}>
            <input ref={input} value={q} placeholder="Jump to a section, copy my email…"
              aria-label="Search commands"
              onChange={(e) => { setQ(e.target.value); setI(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
                if (e.key === "Enter") run(list[i]);
              }} />
            <ul>
              {list.map((it, n) => (
                <li key={it.label}>
                  <button type="button" className={n === i ? "on" : ""}
                    onMouseEnter={() => setI(n)} onClick={() => run(it)}>
                    <span>{it.label}</span><small>{it.hint}</small>
                  </button>
                </li>
              ))}
              {!list.length && <li className="empty">Nothing matches “{q}”.</li>}
            </ul>
          </div>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
