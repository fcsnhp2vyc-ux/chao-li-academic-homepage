import type { Project } from "@/data/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card" id={project.id}>
      <div className="project-number">P{String(index + 1).padStart(2, "0")}</div>
      <div className="project-card-body">
        <div className="project-meta">
          <span>{project.time}</span>
          <span>{project.role}</span>
        </div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="project-details-grid">
          <div>
            <h3>Methods</h3>
            <ul>
              {project.methods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Outputs</h3>
            <ul>
              {project.outputs.map((output) => (
                <li key={output}>{output}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="related-label">
          Related publications: {project.relatedPublicationIds.length ? project.relatedPublicationIds.join(", ") : "None added yet"}
        </p>
      </div>
    </article>
  );
}
