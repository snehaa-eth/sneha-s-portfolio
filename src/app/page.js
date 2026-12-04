import Simulator from "@/components/Simulator";
import Projects from "@/components/Projects";
import CommandMenu from "@/components/CommandMenu";
import {
  EMAIL, RESUME, GITHUB, LINKEDIN, stats, cases, jobs, earlier, recognition,
} from "@/data/site";

export default function Home() {
  return (
    <>
      <header className="bar">
        <a href="#top" className="mark">Snehaa Gupta</a>
        <nav className="nav" aria-label="Sections">
          <a href="#cases">Case studies</a>
          <a href="#work">Work</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <CommandMenu />
      </header>

      <main>
        <section id="top" className="band hero">
          <div className="intro">
            <p className="eyebrow">Product engineer · Mumbai · open to remote</p>
            <h1>I build AI products that hold up in production.</h1>
            <p className="lede">
              ~3 years at early-stage startups. Founding engineer on a product that grew
              to 267K users; now building AI agents, LLM pipelines and the infrastructure
              under them at Proof of Skill. I own features from the first conversation
              with a user to deploy and monitoring.
            </p>
            <p className="ctas">
              <a className="btn solid" href={RESUME} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
              <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
            </p>
          </div>
          <Simulator />
        </section>

        <section className="band stats" aria-label="Results">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="num">{s.big}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        <section id="cases" className="band">
          <h2 className="sec">Case studies</h2>
          <p className="secnote">Each one: the problem, what I built, the hard tradeoff, and the result.</p>
          <div className="cases">
            {cases.map((c, n) => (
              <details key={c.id} className="case" open={n === 0}>
                <summary>
                  <span className="cnum">{String(n + 1)}</span>
                  <span className="ctitle">{c.title}</span>
                  <span className="ctag">{c.tag}</span>
                </summary>
                <dl>
                  <dt>Problem</dt><dd>{c.problem}</dd>
                  <dt>What I built</dt><dd>{c.built}</dd>
                  <dt>Tradeoff</dt><dd>{c.tradeoff}</dd>
                  <dt>Result</dt><dd>{c.result}</dd>
                </dl>
              </details>
            ))}
          </div>
        </section>

        <section id="work" className="band">
          <h2 className="sec">Work</h2>
          {jobs.map((j) => (
            <article key={j.org} className="job">
              <div className="jobside">
                <p className="when">{j.when}</p>
                <p className="note">{j.note}</p>
              </div>
              <div>
                <h3>{j.role}, {j.org}</h3>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
          <article className="job">
            <div className="jobside"><p className="when">2024</p><p className="note">Internships and part-time</p></div>
            <ul className="earlier">
              {earlier.map((e) => (
                <li key={e.org}><b>{e.role}</b>, {e.org} <span className="note">· {e.when}</span></li>
              ))}
            </ul>
          </article>
        </section>

        <section id="projects" className="band">
          <h2 className="sec">Projects</h2>
          <Projects />
        </section>

        <section className="band stats" aria-label="Recognition">
          {recognition.map((r) => (
            <div key={r.label} className="stat">
              <span className="num">{r.big}</span>
              <span>{r.label}</span>
            </div>
          ))}
        </section>

        <section id="contact" className="band contact">
          <h2>Building something with AI agents? Let&apos;s talk.</h2>
          <p className="mail">{EMAIL}</p>
          <p className="ctas">
            <a className="btn solid" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href={RESUME} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          </p>
        </section>
      </main>

      <footer className="band foot">
        <span>© {new Date().getFullYear()} Snehaa Gupta</span>
        <span>Press ⌘K (Ctrl K) for the quick menu</span>
      </footer>
    </>
  );
}
