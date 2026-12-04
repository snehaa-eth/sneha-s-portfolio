"use client";
import { useState } from "react";
import { projects } from "@/data/site";

const FILTERS = ["All", "AI", "Full-stack", "Web3"];

export default function Projects() {
  const [f, setF] = useState("All");
  const shown = f === "All" ? projects : projects.filter((p) => p.kind.includes(f));

  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects">
        {FILTERS.map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={f === k}
            onClick={() => setF(k)}>
            {k}
            <span className="count">
              {k === "All" ? projects.length : projects.filter((p) => p.kind.includes(k)).length}
            </span>
          </button>
        ))}
      </div>
      <ul className="grid">
        {shown.map((p) => (
          <li key={p.title} className="card">
            {p.image ? (
              <img src={p.image} alt="" loading="lazy" className="thumb" />
            ) : (
              <div className="thumb blank" aria-hidden="true">{p.title}</div>
            )}
            <div className="cardbody">
              {p.badge && <p className="badge">{p.badge}</p>}
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="tech">{p.tech}</p>
              <p className="links">
                {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer">Code ↗</a>}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
