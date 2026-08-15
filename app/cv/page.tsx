import type { Metadata } from "next";
import { CvButton } from "@/components/cv-button";
import { PublicationList } from "@/components/publication-list";
import { academicService, awards, researchExperience, skills } from "@/data/cv";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae of Chao Li: education, research, publications, projects, awards, skills, and service.",
};

export default function CvPage() {
  return (
    <>
      <section className="page-intro container cv-header">
        <div>
          <p className="eyebrow">Curriculum vitae</p>
          <h1>Chao Li</h1>
          <p className="cv-updated">Last updated: {profile.cv.updated}</p>
        </div>
        <CvButton />
      </section>

      <section className="content-section surface">
        <div className="container cv-stack">
          <section className="cv-section">
            <h2>Education</h2>
            <div>
              {education.map((item) => (
                <article className="cv-entry" key={item.id}>
                  <time>{item.period}</time>
                  <div>
                    <h3>{item.degree} · {item.field}</h3>
                    <p>{item.institution}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Research experience</h2>
            <div>
              {researchExperience.map((item) => (
                <article className="cv-entry" key={`${item.period}-${item.role}`}>
                  <time>{item.period}</time>
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.organization}</p>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Publications</h2>
            <PublicationList items={publications} compact />
          </section>

          <section className="cv-section">
            <h2>Projects</h2>
            <div>
              {projects.map((project) => (
                <article className="cv-entry" key={project.id}>
                  <time>{project.time}</time>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Awards</h2>
            <div>
              {awards.map((award) => (
                <article className="cv-entry" key={`${award.year}-${award.title}`}>
                  <time>{award.year}</time>
                  <div>
                    <h3>{award.title}</h3>
                    {award.organization ? <p>{award.organization}</p> : null}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Skills</h2>
            <div className="skills-list">
              {skills.map((skill) => (
                <div className="skills-row" key={skill.category}>
                  <h3>{skill.category}</h3>
                  <p>{skill.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h2>Academic service</h2>
            <div>
              {academicService.map((item) => (
                <article className="cv-entry" key={`${item.period}-${item.activity}`}>
                  <time>{item.period}</time>
                  <div><h3>{item.activity}</h3></div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
