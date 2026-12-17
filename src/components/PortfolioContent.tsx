import { SkillsLab } from "./SkillsLab";
import { ContactForm } from "./ContactForm";
import { ProjectWalkthrough } from "./ProjectWalkthrough";
import { useState } from "react";
import { portfolio, publicLink } from "../data/portfolio";
import type { Zone } from "../data/zones";
function Link({ url, children }: { url: string; children: React.ReactNode }) {
  const href = publicLink(url);
  return href ? (
    <a
      className="content-link"
      href={
        href.startsWith("/") ? import.meta.env.BASE_URL + href.slice(1) : href
      }
      target={
        href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined
      }
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ) : null;
}
export function ProjectGallery({ projectId }: { projectId?: string }) {
  const [query, setQuery] = useState(
    portfolio.projects.find((p) => p.id === projectId)?.title ?? "",
  );
  const [tag, setTag] = useState("All");
  const tags = ["All", ...new Set(portfolio.projects.flatMap((p) => p.tags))];
  const projects = portfolio.projects.filter(
    (p) =>
      (tag === "All" || p.tags.includes(tag)) &&
      `${p.title} ${p.summary} ${p.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <div className="project-gallery">
      <label className="search-label">
        Find a project
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or technologies"
        />
      </label>
      <div
        className="project-filters"
        aria-label="Filter projects by technology"
      >
        {tags.map((t) => (
          <button key={t} aria-pressed={tag === t} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="result-count" role="status">
        {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>
      {projects.map((p) => (
        <article className="project-card" key={p.id}>
          <div className="project-art" aria-hidden="true">
            <span>
              M<span>V</span>
            </span>
            <div className="art-road" />
            <i />
            <i />
            <i />
          </div>
          <div className="project-body">
            <span className="eyebrow">{p.category}</span>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <ProjectWalkthrough project={p} />
            <details>
              <summary>Read case study</summary>
              <div className="case-study">
                <h4>The challenge</h4>
                <p>{p.problem}</p>
                <h4>The approach</h4>
                <ul>
                  {p.approach.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <h4>Project highlights</h4>
                <p>{p.outcome}</p>
              </div>
            </details>
            {p.source && <Link url={p.source}>Source code</Link>}
            {p.demo && <Link url={p.demo}>Live demo</Link>}
          </div>
        </article>
      ))}
      {projects.length === 0 && (
        <div className="empty-results">
          <p>No projects match this search.</p>
          <button
            onClick={() => {
              setQuery("");
              setTag("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
export function PortfolioContent({
  zoneId,
  onExplore,
  onRamps,
  projectId,
}: {
  projectId?: string;
  zoneId: Zone["id"];
  onExplore?: () => void;
  onRamps?: () => void;
}) {
  switch (zoneId) {
    case "welcome":
      return (
        <div>
          <p>
            Welcome to MAYURVERSE. Take a scenic route through the city or jump
            straight to the sections that interest you.
          </p>
          <div className="welcome-choices">
            <span>8 places to explore</span>
            <span>Two ways to discover</span>
          </div>
          {onExplore && (
            <button className="primary-action" onClick={onExplore}>
              Explore the world
            </button>
          )}
        </div>
      );
    case "about":
      return (
        <div>
          {portfolio.introduction ? <p>{portfolio.introduction}</p> : null}
          {portfolio.location && (
            <p>
              <strong>Based in</strong> {portfolio.location}
            </p>
          )}
          {portfolio.opportunities && (
            <p>
              <strong>Open to</strong> {portfolio.opportunities}
            </p>
          )}
          {portfolio.resume ? (
            <Link url={portfolio.resume.url}>{portfolio.resume.label}</Link>
          ) : null}
        </div>
      );
    case "skills":
      return portfolio.skills.length ? (
        <div className="skill-groups">
          <SkillsLab />
          {portfolio.skills.map((g) => (
            <div key={g.category}>
              <h3>{g.category}</h3>
              <div className="tags">
                {g.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null;
    case "projects":
      return <ProjectGallery projectId={projectId} />;
    case "experience":
      return portfolio.experience.length ? (
        <ol className="timeline">
          {portfolio.experience.map((item, i) => (
            <li key={i}>
              <span className="eyebrow">{item.dates}</span>
              <h3>{item.role}</h3>
              <strong>{item.organization}</strong>
              <ul>
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      ) : null;
    case "education":
      return portfolio.education.length ? (
        <ol className="timeline">
          {portfolio.education.map((item, i) => (
            <li key={i}>
              <span className="eyebrow">{item.dates}</span>
              <h3>{item.qualification}</h3>
              <strong>{item.institution}</strong>
              {item.details && <p>{item.details}</p>}
              {item.url && <Link url={item.url}>View credential</Link>}
            </li>
          ))}
        </ol>
      ) : null;
    case "contact":
      return portfolio.contacts.length ? (
        <div className="contact-links">
          <p>Start a conversation through one of these channels.</p>
          <ContactForm />
          {portfolio.contacts.map((c) => (
            <Link key={c.label} url={c.url}>
              {c.label}
            </Link>
          ))}
        </div>
      ) : null;
    case "playground":
      return (
        <div>
          <p>
            Take the orange ramp, explore the trails, and put the SUV’s
            suspension to work.
          </p>
          <div className="control-guide">
            <span>
              <kbd>WASD</kbd> Drive
            </span>
            <span>
              <kbd>Space</kbd> Brake
            </span>
            <span>
              <kbd>R</kbd> Recover
            </span>
            <span>
              <kbd>P</kbd> Pause
            </span>
          </div>
          <p>
            Press E near a zone to open it. Open all eight zones to fill your
            exploration passport for this visit.
          </p>
          {onRamps && (
            <button className="primary-action" onClick={onRamps}>
              Drive to the ramps
            </button>
          )}
        </div>
      );
  }
}
