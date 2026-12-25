import Avatar from "@/components/Avatar";
import ContactForm from "@/components/ContactForm";
import SpeedChart from "@/components/SpeedChart";
import { withBase } from "@/lib/base";
import {
  about, beyond, earlier, education, experience, impact, profile,
  projects, publications, skills, teaching,
} from "@/lib/data";

const nav = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Research", "#research"],
  ["Teaching", "#teaching"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap top-inner">
          <a className="brand" href="#top">{profile.name}</a>
          <nav aria-label="Sections">
            {nav.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-text">
            <p className="eyebrow">{profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="headline">{profile.headline}</p>
            <p className="intro">{profile.intro}</p>
            <div className="cta">
              <a className="btn primary" href={withBase(profile.resume)} download>Download resume</a>
              <a className="btn" href="#contact">Get in touch</a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn ghost" href={profile.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>
              {profile.github && (
                <a className="btn ghost" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              )}
            </div>
            <p className="meta">{profile.location}</p>
          </div>
          <Avatar name={profile.name} />
        </section>

        <section className="wrap impact" aria-label="Highlights">
          {impact.map((i) => (
            <div key={i.value} className="stat">
              <div className="stat-value">{i.value}</div>
              <div className="stat-sub">{i.sub}</div>
            </div>
          ))}
        </section>

        <section className="wrap section" id="about">
          <h2>About</h2>
          <div className="about-grid">
            <div className="prose">
              {about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="edu">
              <h3>Education</h3>
              {education.map((e) => (
                <div key={e.school} className="edu-item">
                  <strong>{e.school}</strong>
                  <span>{e.degree}</span>
                  <span className="muted">{e.dates}</span>
                  <span className="muted">{e.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section" id="experience">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={job.org} className="job">
              <header className="job-head">
                <div>
                  <h3>{job.org}</h3>
                  <p className="muted">{job.place}</p>
                </div>
                <ul className="roles">
                  {job.roles.map((r) => (
                    <li key={r.title}><strong>{r.title}</strong> <span className="muted">{r.dates}</span></li>
                  ))}
                </ul>
              </header>
              <p className="prose-p">{job.summary}</p>
              <SpeedChart />
              <div className="cards">
                {job.work.map((w) => (
                  <div key={w.name} className="card">
                    <h4>{w.name}</h4>
                    <p>{w.text}</p>
                    <ul className="tags">{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                ))}
              </div>
              <p className="prose-p">{job.extras}</p>
            </article>
          ))}
          <h3 className="sub">Earlier internships</h3>
          <ul className="earlier">
            {earlier.map((e) => (
              <li key={e.org}>
                <span><strong>{e.org}</strong>, {e.role}</span>
                <span className="muted">{e.dates}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" id="projects">
          <h2>Projects</h2>
          <div className="cards two">
            {projects.map((p) => (
              <article key={p.title} className="card">
                <p className="eyebrow small">{p.tag}</p>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
                <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="links">
                  {p.link && (
                    <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">View code</a>
                  )}
                  {"demo" in p && p.demo && (
                    <a className="link" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="research">
          <h2>Research publications</h2>
          <ol className="pubs">
            {publications.map((p) => (
              <li key={p.title}>
                <span className="year">{p.year}</span>
                <div>
                  <strong>{p.title}</strong>
                  <span className="muted">{p.venue}</span>
                </div>
              </li>
            ))}
          </ol>
          <a className="link" href={profile.scholar} target="_blank" rel="noopener noreferrer">See all on Google Scholar</a>
        </section>

        <section className="wrap section" id="teaching">
          <h2>Teaching, mentoring, and leadership</h2>
          <div className="cards two">
            {teaching.map((t) => (
              <div key={t.title} className="card">
                <h4>{t.title}</h4>
                <p className="muted">{t.place}, {t.dates}</p>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <ul className="beyond">
            {beyond.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </section>

        <section className="wrap section" id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section contact" id="contact">
          <h2>Contact</h2>
          <div className="contact-grid">
            <div className="prose">
              <p>I am looking for Summer 2027 internships and research roles in AI, machine learning, and data. The fastest way to reach me is email.</p>
              <ul className="contact-list">
                <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href={profile.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></li>
                <li>{profile.location}</li>
              </ul>
              <a className="btn primary" href={withBase(profile.resume)} download>Download resume</a>
            </div>
            <ContactForm email={profile.email} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">{profile.name}. Built with Next.js.</div>
      </footer>
    </>
  );
}
