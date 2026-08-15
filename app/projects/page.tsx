import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research projects led or contributed to by Chao Li.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Research questions in practice."
        description="Five funded projects cover underground evacuation networks, visual conditions, urban evacuation, subway-station safety, and emergency-platform research."
      />
      <section className="content-section surface">
        <div className="container project-list">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.id} />
          ))}
        </div>
      </section>
    </>
  );
}
