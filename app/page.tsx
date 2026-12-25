import Avatar from "@/components/Avatar";
import ContactForm from "@/components/ContactForm";
import CountUp from "@/components/CountUp";
import Header from "@/components/Header";
import ProjectGrid from "@/components/ProjectGrid";
import Reveal from "@/components/Reveal";
import Rotator from "@/components/Rotator";
import SpeedChart from "@/components/SpeedChart";
import Timeline from "@/components/Timeline";
import { withBase } from "@/lib/base";
import {
  about, beyond, education, focus, impact, issExtras, issWork, leadership,
  profile, projects, publications, roles, skills, teaching,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header name={profile.name} />

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-text">
            <p className="eyebrow">{profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="headline">{profile.headline}</p>
            <p className="focus">Currently focused on <Rotator words={focus} /></p>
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
            <div key={i.sub} className="stat">
              <div className="stat-value">
                {i.count !== undefined ? <CountUp to={i.count} decimals={i.decimals} suffix={i.suffix} /> : i.value}
              </div>
              <div className="stat-sub">{i.sub}</div>
            </div>
          ))}
        </section>

        <section className="wrap section" id="about">
          <Reveal>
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
          </Reveal>
        </section>

        <section className="wrap section" id="experience">
          <Reveal>
            <h2>Experience</h2>
            <p className="lead">Nine roles across industry, research, and development, from 2021 to 2026. Use the filters to focus on one kind of work.</p>
            <Timeline roles={roles}>
              <div className="iss-extra">
                <SpeedChart />
                <h4 className="mini">What I built at ISS Stoxx</h4>
                <div className="cards">
                  {issWork.map((w) => (
                    <div key={w.name} className="card lift">
                      <h4>{w.name}</h4>
                      <p>{w.text}</p>
                      <ul className="tags">{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <p className="prose-p">{issExtras}</p>
              </div>
            </Timeline>
          </Reveal>
        </section>

        <section className="wrap section" id="projects">
          <Reveal>
            <h2>Projects</h2>
            <ProjectGrid projects={projects} />
          </Reveal>
        </section>

        <section className="wrap section" id="research">
          <Reveal>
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
          </Reveal>
        </section>

        <section className="wrap section" id="teaching">
          <Reveal>
            <h2>Teaching, mentoring, and leadership</h2>
            <div className="cards two">
              {teaching.map((t) => (
                <div key={t.title} className="card lift">
                  <h4>{t.title}</h4>
                  <p className="muted">{t.place}, {t.dates}</p>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
            <h3 className="sub">Leadership and community</h3>
            <div className="cards two">
              {leadership.map((t) => (
                <div key={t.title + t.place} className="card lift">
                  <h4>{t.title}</h4>
                  <p className="muted">{t.place}</p>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
            <ul className="beyond">
              {beyond.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </Reveal>
        </section>

        <section className="wrap section" id="skills">
          <Reveal>
            <h2>Skills</h2>
            <div className="skills">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="wrap section contact" id="contact">
          <Reveal>
            <h2>Contact</h2>
            <div className="contact-grid">
              <div className="prose">
                <p>I am looking for Summer 2027 internships and research roles in AI, machine learning, and data. The fastest way to reach me is email.</p>
                <ul className="contact-list">
                  <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                  <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                  <li><a href={profile.scholar} target="_blank" rel="noopener noreferrer">Google Scholar</a></li>
                  <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                  <li>{profile.location}</li>
                </ul>
                <a className="btn primary" href={withBase(profile.resume)} download>Download resume</a>
              </div>
              <ContactForm email={profile.email} />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">{profile.name}. Built with Next.js.</div>
      </footer>
    </>
  );
}
