import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { PublicationList } from "@/components/publication-list";
import { publications, selectedPublications } from "@/data/publications";

export const metadata: Metadata = {
  title: "Publications",
  description: "Selected and complete publication list for Chao Li.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Publications"
        title="Publications and scholarly outputs."
        description="Publication records support article, PDF, code, data, and BibTeX links. Chao Li’s name is highlighted automatically when it is entered as a separate author."
      />

      <section className="content-section surface">
        <div className="container">
          <p className="eyebrow">Selected publications</p>
          <PublicationList items={selectedPublications} />
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Complete record</p>
              <h2>All publications</h2>
            </div>
          </div>
          <div className="filter-preview" aria-label="Planned publication filters">
            <button type="button" disabled>Year</button>
            <button type="button" disabled>Topic</button>
            <button type="button" disabled>First author</button>
            <button type="button" disabled>Journal</button>
            <p>Filter controls are reserved for a future release.</p>
          </div>
          <PublicationList items={publications} />
        </div>
      </section>
    </>
  );
}
