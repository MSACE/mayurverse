import { profile } from "../data/profile";
export function Profile() {
  return (
    <article className="profile">
      <p className="site-name">MAYURVERSE</p>
      <h1>{profile.name}</h1>
      <p className="role">Java &amp; Python Developer</p>
      <p className="education">
        B.Tech Computer Science and Engineering
        <br />
        Birla Institute of Technology, Mesra
        <br />
        Expected graduation: 2027
      </p>
      <nav aria-label="Portfolio sections">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <section id="about">
        <h2>About</h2>
        <p>{profile.introduction}</p>
      </section>
      <section id="education">
        <h2>Education</h2>
        {profile.education.map((e) => (
          <div className="card" key={e.qualification}>
            <h3>{e.qualification}</h3>
            <p>{e.institution}</p>
            <p>{e.dates}</p>
            <p>{e.details}</p>
            {e.url && (
              <a href={e.url} target="_blank" rel="noopener noreferrer">
                View certificate
              </a>
            )}
          </div>
        ))}
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <div className="cards">
          {profile.projects.map((p) => (
            <article className="card" key={p.id}>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a href={p.source} target="_blank" rel="noopener noreferrer">
                GitHub repository
              </a>
            </article>
          ))}
        </div>
      </section>
      <section id="experience">
        <h2>Experience</h2>
        {profile.experience.map((e) => (
          <article className="card" key={e.organization}>
            <h3>{e.role}</h3>
            <p>
              {e.organization} · {e.dates}
            </p>
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section id="skills">
        <h2>Skills</h2>
        {profile.skills.map((g) => (
          <div key={g.category}>
            <h3>{g.category}</h3>
            <div className="tags">
              {g.items.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        ))}
        <a
          href={import.meta.env.BASE_URL + "Mayur_Saini_Resume.pdf"}
          target="_blank"
          rel="noopener noreferrer"
        >
          View resume (PDF)
        </a>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <p>{profile.opportunities}</p>
        <nav aria-label="Contact links">
          {profile.contacts.map((c) => (
            <a key={c.label} href={c.url}>
              {c.label}
            </a>
          ))}
        </nav>
      </section>
      <footer>Mayur Saini</footer>
    </article>
  );
}
