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
