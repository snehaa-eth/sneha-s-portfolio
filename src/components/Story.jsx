"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useTransform, useReducedMotion } from "framer-motion";
import { EMAIL, RESUME, GITHUB, LINKEDIN, NOTION } from "@/data/site";

const StoryScene = dynamic(() => import("./StoryScene"), {
  ssr: false,
  loading: () => <div className="sceneload" aria-hidden="true" />,
});

const NAMES = ["Intro", "Hackathons", "StreamNFT", "Proof of Skill", "Next"];

function Chapter({ n, children }) {
  const reduce = useReducedMotion();
  return (
    <div className="chapter" id={`ch-${n}`}>
      <motion.div className="copy"
        initial={reduce ? false : { opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function Story() {
  const ref = useRef(null);
  const progress = useRef(0);
  const [ch, setCh] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
    const c = Math.round(v * 4);
    if (c !== ch) setCh(c);
  });
  const users = useTransform(scrollYProgress, [0.25, 0.42], [5, 267], { clamp: true });
  const usersText = useTransform(users, (v) => `${Math.round(v)}K`);

  return (
    <section id="top" className="story" ref={ref} aria-label="My story">
      <div className="stage">
        <StoryScene progress={progress} chapter={ch} />
        <nav className="rail" aria-label="Story chapters">
          {NAMES.map((name, n) => (
            <a key={name} href={`#ch-${n}`} className={n === ch ? "on" : ""} aria-current={n === ch ? "step" : undefined}>
              <span>{name}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="chapters">
        <Chapter n={0}>
          <p className="eyebrow">Snehaa Gupta · Product engineer · Mumbai</p>
          <h1>I build products end to end, from the first user conversation to production.</h1>
          <p className="lede">
            Full-stack web apps, backends and APIs, AI features, smart contracts, and the
            cloud infrastructure they run on. ~3 years at early-stage startups.
          </p>
          <p className="ctas">
            <a className="btn solid" href={RESUME} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
            <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn" href={NOTION} target="_blank" rel="noopener noreferrer">Full profile (Notion)</a>
          </p>
          <p className="cue">Scroll for the story ↓</p>
        </Chapter>

        <Chapter n={1}>
          <p className="eyebrow">2020 – 2024 · Hackathons and open source</p>
          <h2>It started with building lots of small things, fast.</h2>
          <p className="lede">
            While studying electronics at IIIT Dharwad, I built at hackathons, contributed to
            open source as an OnlyDust fellow, and ran workshops for the Starknet developer
            community. Hackathons taught me to ship a working product in a day and a half.
          </p>
          <div className="minis">
            <p><b>15+</b>hackathon wins</p>
            <p><b>25+</b>merged open-source PRs</p>
            <p><b>1.6K</b>devs at my Starknet workshop</p>
          </div>
        </Chapter>

        <Chapter n={2}>
          <p className="eyebrow">2024 – 2025 · Dan Labs / StreamNFT</p>
          <h2>Then one product, end to end.</h2>
          <p className="counter"><motion.span>{usersText}</motion.span><small>users, from ~5K</small></p>
          <p className="lede">
            I joined as a frontend intern and grew into the founding engineer, owning
            frontend, backend and smart contracts. I worked directly with 10+ partner teams,
            built an SDK that cut their onboarding effort by ~40%, and cut API latency from
            ~1,000 to ~300 ms.
          </p>
        </Chapter>

        <Chapter n={3}>
          <p className="eyebrow">2026 · Proof of Skill</p>
          <h2>Now: an AI hiring platform, across the whole stack.</h2>
          <p className="lede">
            I build features and the systems under them: an integrity check for recorded
            interviews, video recording that adapts to slow connections, recruiter workflows,
            semantic search on pgvector, and zero-downtime deploys on AWS. One fix took a
            recruiter API from 10–14 s to under 1 s.
          </p>
          <p className="hint">Click a glowing node to read the story behind it.</p>
        </Chapter>

        <Chapter n={4}>
          <p className="eyebrow">Next</p>
          <h2>Looking for a small team where one engineer can own the product.</h2>
          <p className="lede">
            Full-stack, backend or forward-deployed. I like being close to users, shipping
            fast, and checking afterwards that it actually worked.
          </p>
          <p className="ctas">
            <a className="btn solid" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href="#cases">Read the case studies</a>
          </p>
        </Chapter>
      </div>
    </section>
  );
}
