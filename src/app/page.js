import Simulator from "@/components/Simulator";
import Projects from "@/components/Projects";
import CommandMenu from "@/components/CommandMenu";
import Story from "@/components/Story";
import Reveal from "@/components/Reveal";
import {
  EMAIL, RESUME, LINKEDIN, cases, jobs, earlier,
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
        <Story />

        <Reveal id="cases" className="band">
          <h2 className="sec">Case studies</h2>
          <p className="secnote">The problem, what I built, the hard tradeoff, and the result.</p>
          <div className="cases">
            {cases.map((c, n) => (
              <details key={c.id} id={`case-${c.id}`} className="case" open={n === 0}>
                <summary>
                  <span className="cnum">{String(n + 1).padStart(2, "0")}</span>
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
        </Reveal>

        <Reveal id="try" className="band split">
          <div>
            <h2 className="sec">Play with one fix</h2>
            <p className="secnote big">
              Candidates on slow connections used to wait up to ~40 minutes after pressing
              Submit. Drag the sliders to see the old recording pipeline against the one
              I rebuilt.
            </p>
          </div>
          <Simulator />
        </Reveal>

        <Reveal id="work" className="band">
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
        </Reveal>

        <Reveal id="projects" className="band">
          <h2 className="sec">Projects</h2>
          <Projects />
        </Reveal>

        <Reveal id="contact" className="band contact">
          <h2>Want to build something together?</h2>
          <p className="mail">{EMAIL}</p>
          <p className="ctas">
            <a className="btn solid" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href={RESUME} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          </p>
        </Reveal>
      </main>

      <footer className="band foot">
        <span>© {new Date().getFullYear()} Snehaa Gupta</span>
        <span>Press ⌘K (Ctrl K) for the quick menu</span>
      </footer>
    </>
  );
}
