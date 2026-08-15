import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { education } from "@/data/education";
import { profile, researchInterests } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Biography, education, and research interests of Chao Li.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="Research shaped by people, places, and movement."
        description="Academic background and research interests in pedestrian evacuation, computational modelling, and underground-space safety."
      />

      <section className="content-section surface">
        <div className="container two-column-section">
          <div className="side-title">
            <p className="eyebrow">01</p>
            <h2>Biography</h2>
          </div>
          <p className="prose-large">{profile.biography}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container two-column-section">
          <div className="side-title">
            <p className="eyebrow">02</p>
            <h2>Education</h2>
          </div>
          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item" key={item.id}>
                <time className="timeline-period">{item.period}</time>
                <div>
                  <h3>{item.degree}</h3>
                  <p className="timeline-field">{item.field}</p>
                  <p className="timeline-detail">{item.institution}</p>
                  {item.location ? <p className="timeline-location">{item.location}</p> : null}
                  {item.details ? <p className="timeline-detail">{item.details}</p> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section surface">
        <div className="container two-column-section">
          <div className="side-title">
            <p className="eyebrow">03</p>
            <h2>Research interests</h2>
          </div>
          <div className="interest-grid">
            {researchInterests.map((interest) => (
              <article className="interest-card" key={interest.title}>
                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
