import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { resources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources",
  description: "Future code, models, protocols, datasets, and research materials from Chao Li.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Resources"
        title="Reusable research materials."
        description="This page is prepared for future code, models, MATLAB scripts, experimental protocols, datasets, and supporting materials."
      />

      <section className="content-section surface">
        <div className="container">
          <div className="resources-lead">
            <p>Release status</p>
            <h2>Resources will be gradually released.</h2>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container resource-grid">
          {resources.map((resource) => (
            <article className="resource-card" key={resource.id}>
              <span className="resource-type">{resource.type}</span>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <p className="resource-status">{resource.available ? "Available" : "Release pending"}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
