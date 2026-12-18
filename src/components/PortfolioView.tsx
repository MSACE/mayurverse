import { portfolio } from "../data/portfolio";
import { zones } from "../data/zones";
import { PortfolioContent } from "./PortfolioContent";
export function PortfolioView({
  failed,
  onExplore,
  onRamps,
}: {
  failed: boolean;
  onExplore: () => void;
  onRamps: () => void;
}) {
  return (
    <article className="portfolio rich-portfolio">
      <div className="portfolio-hero">
        <div>
          <div className="eyebrow">MAYURVERSE / PERSONAL PORTFOLIO</div>
          <h1>
            {portfolio.name ?? "The journey,"}
            <br />
            <em>{portfolio.headline ?? "at a glance."}</em>
          </h1>
          <p className="portfolio-lead">
            {portfolio.introduction ??
              "Explore my projects, experience and interests."}
          </p>
          {!failed && (
            <button className="primary-action" onClick={onExplore}>
              Explore the 3D world
            </button>
          )}
        </div>
        <div className="portfolio-stamp" aria-hidden="true">
          <span>M</span>
          <small>MAYUR SAINI</small>
        </div>
      </div>
      {failed && (
        <p role="status" className="notice">
          3D is unavailable. All portfolio sections remain available below.
        </p>
      )}
      <div className="portfolio-grid">
        {zones.map((z) => (
          <section
            className={`portfolio-section section-${z.id}`}
            id={z.id}
            key={z.id}
            style={{ "--zone-color": z.color } as React.CSSProperties}
          >
            <div className="section-heading">
              <span
                className="section-marker"
                style={{ background: z.color }}
              />
              <h2>{z.name}</h2>
            </div>
            <p className="section-description">{z.description}</p>
            <PortfolioContent
              zoneId={z.id}
              onExplore={failed ? undefined : onExplore}
              onRamps={failed ? undefined : onRamps}
            />
          </section>
        ))}
      </div>
      <footer>Mayur Saini · MAYURVERSE</footer>
    </article>
  );
}
