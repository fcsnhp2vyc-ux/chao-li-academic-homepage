import { linkForDoi, isPublicUrl } from "@/lib/content";
import type { Publication } from "@/data/types";

function AuthorList({ authors }: { authors: string[] }) {
  return (
    <p className="publication-authors">
      {authors.map((author, index) => {
        const isChaoLi = /^(chao li|li chao|李超)$/i.test(author.trim());
        return (
          <span key={`${author}-${index}`}>
            {index > 0 ? ", " : ""}
            {isChaoLi ? <strong>{author}</strong> : author}
          </span>
        );
      })}
    </p>
  );
}

export function PublicationList({ items, compact = false }: { items: Publication[]; compact?: boolean }) {
  return (
    <div className={`publication-list ${compact ? "is-compact" : ""}`}>
      {items.map((publication, index) => {
        const doiHref = linkForDoi(publication.doi);
        const links = [
          { label: "Article", href: isPublicUrl(publication.url) ? publication.url : undefined },
          { label: "DOI", href: doiHref },
          { label: "PDF", href: isPublicUrl(publication.pdf) ? publication.pdf : undefined },
          { label: "Code", href: isPublicUrl(publication.code) ? publication.code : undefined },
          { label: "Data", href: isPublicUrl(publication.data) ? publication.data : undefined },
          { label: "BibTeX", href: isPublicUrl(publication.bibtex) ? publication.bibtex : undefined },
        ].filter((link): link is { label: string; href: string } => Boolean(link.href));

        return (
          <article className="publication-item" key={publication.id} id={publication.id}>
            <div className="publication-index">{String(index + 1).padStart(2, "0")}</div>
            <div className="publication-content">
              <div className="publication-topline">
                <span>{publication.year}</span>
                <span>{publication.status}</span>
                {publication.firstAuthor ? <span>First author</span> : null}
                {publication.correspondingAuthor ? <span>Corresponding author</span> : null}
              </div>
              <h3>{publication.title}</h3>
              <AuthorList authors={publication.authors} />
              <p className="publication-venue">
                <em>{publication.journal}</em>
                {publication.volume ? `, ${publication.volume}` : ""}
                {publication.issue ? `(${publication.issue})` : ""}
                {publication.pages ? `, ${publication.pages}` : ""}
              </p>
              {!compact ? (
                <div className="tag-list">
                  {publication.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
              ) : null}
              {links.length ? (
                <div className="publication-links">
                  {links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="links-pending">Links will appear when publication data is added.</p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
