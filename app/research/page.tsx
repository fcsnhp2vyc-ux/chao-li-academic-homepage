import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/page-intro";
import { PublicationList } from "@/components/publication-list";
import { publications } from "@/data/publications";
import { researchThemes } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description: "Research themes in pedestrian evacuation modelling, underground safety, evacuation networks, and virtual-reality experiments.",
};

export default function ResearchPage() {
  return (
    <>
      <PageIntro
        eyebrow="Research"
        title="Four themes. One safety challenge."
        description="The research is organised by connected questions: how people move, respond, and evacuate through buildings, metro stations, and deep underground environments."
      />

      <section className="content-section surface">
        <div className="container research-theme-stack">
          {researchThemes.map((theme) => {
            const related = publications.filter((publication) =>
              theme.relatedPublicationIds.includes(publication.id),
            );

            return (
              <article className="research-theme-card" id={theme.id} key={theme.id}>
                <div className="research-theme-content">
                  <p className="eyebrow">Theme {theme.number}</p>
                  <h2>{theme.title}</h2>
                  <p className="theme-summary">{theme.summary}</p>
                  <div className="research-question">
                    <h3>Research question</h3>
                    <p>{theme.question}</p>
                  </div>
                  <div className="methods-block">
                    <h3>Methods</h3>
                    <div className="tag-list">
                      {theme.methods.map((method) => (
                        <span key={method}>{method}</span>
                      ))}
                    </div>
                  </div>
                  {related.length ? (
                    <div className="methods-block">
                      <h3>Related publications</h3>
                      <PublicationList items={related} compact />
                    </div>
                  ) : null}
                </div>
                {theme.figure?.available ? (
                  <div className="research-figure">
                    <Image src={theme.figure.src} alt={theme.figure.alt} width={720} height={900} />
                  </div>
                ) : (
                  <div className="research-figure" role="img" aria-label={`${theme.title} figure placeholder`}>
                    <span>{theme.number}</span>
                    <span>[REPRESENTATIVE FIGURE]</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
