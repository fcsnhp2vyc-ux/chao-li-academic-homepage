import Link from "next/link";
import { CvButton } from "@/components/cv-button";
import { ProfilePhoto } from "@/components/profile-photo";
import { PublicationList } from "@/components/publication-list";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { profile, researchInterests, socialLinks } from "@/data/profile";
import { selectedProjects } from "@/data/projects";
import { selectedPublications } from "@/data/publications";
import { researchThemes } from "@/data/research";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Academic homepage · V0.1</p>
            <h1>
              Chao Li <span>李超</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-affiliation">{profile.affiliation}</p>
            <p className="hero-statement">{profile.researchStatement}</p>
            <div className="hero-actions">
              <CvButton />
              <Link className="button button-secondary" href="/contact">
                Contact <span aria-hidden="true">→</span>
              </Link>
            </div>
            <SocialLinks links={socialLinks} />
          </div>
          <ProfilePhoto />
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionHeading
            eyebrow="Research at a glance"
            title="Understanding movement. Designing safer evacuation."
            description="Four connected areas frame the current research programme, from computational models to human-centred experiments."
            link={{ href: "/research", label: "Explore research" }}
          />
          <div className="glance-grid">
            {researchInterests.map((interest, index) => (
              <article className="glance-card" key={interest.title}>
                <span className="glance-number">0{index + 1}</span>
                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section surface">
        <div className="container">
          <SectionHeading
            eyebrow="Selected publications"
            title="Representative scholarly work"
            description="Selected work spans full-scale subway-station experiments, coupled evacuation modelling, immersive virtual reality, and underground-space safety."
            link={{ href: "/publications", label: "All publications" }}
          />
          <PublicationList items={selectedPublications.slice(0, 5)} compact />
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <SectionHeading
            eyebrow="Current research"
            title="Research themes"
            description="A thematic view of the questions, methods, and environments that connect the work."
          />
          <div className="theme-list">
            {researchThemes.map((theme) => (
              <article className="theme-row" key={theme.id}>
                <span className="theme-row-number">{theme.number}</span>
                <h3>{theme.title}</h3>
                <p>{theme.summary}</p>
                <Link href={`/research#${theme.id}`} aria-label={`Read about ${theme.title}`}>
                  →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section surface">
        <div className="container">
          <SectionHeading
            eyebrow="Selected research projects"
            title="Work in context"
            description="Funded projects connect evacuation research with underground-space design, visual conditions, and disaster-response planning."
            link={{ href: "/projects", label: "View all projects" }}
          />
          <div className="project-preview-grid">
            {selectedProjects.map((project, index) => (
              <article className="project-preview" key={project.id}>
                <span className="project-number">P{String(index + 1).padStart(2, "0")}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Link className="text-link" href={`/projects#${project.id}`}>
                  Project details <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
