import { useState } from "react";
import type { Project } from "../data/portfolio";
export function ProjectWalkthrough({ project }: { project: Project }) {
  const [step, setStep] = useState(0);
  return (
    <section
      className="project-walkthrough"
      aria-label={`${project.title} approach walkthrough`}
    >
      <h4>Explore the approach</h4>
      <div className="walkthrough-steps">
        {project.approach.map((_, i) => (
          <button
            key={i}
            aria-pressed={step === i}
            aria-label={`${project.title} approach step ${i + 1}`}
            onClick={() => setStep(i)}
          >
            <span>0{i + 1}</span>
            {i < project.approach.length - 1 && <i aria-hidden="true">→</i>}
          </button>
        ))}
      </div>
      <p role="status">{project.approach[step]}</p>
      <small>Architecture walkthrough</small>
    </section>
  );
}
