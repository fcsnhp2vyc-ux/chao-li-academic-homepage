import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { profile, socialLinks } from "@/data/profile";
import { isPlaceholder, isPublicUrl } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact details and academic profiles for Chao Li.",
};

export default function ContactPage() {
  const rows = [
    { label: "Email", value: profile.email },
    { label: "University", value: profile.affiliation },
    ...socialLinks.filter((link) => link.label !== "Email").map((link) => ({ label: link.label, value: link.value })),
  ];

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Get in touch."
        description="For research discussion, collaboration, and academic enquiries, please use the contact details below."
      />
      <section className="content-section surface">
        <div className="container contact-grid">
          <p className="contact-statement">
            Interested in pedestrian evacuation, computational modelling, experimental research, or underground-space safety?
          </p>
          <dl className="contact-list">
            {rows.map((row) => {
              const emailHref = row.label === "Email" && !isPlaceholder(row.value) ? `mailto:${row.value}` : undefined;
              const href = emailHref ?? (isPublicUrl(row.value) ? row.value : undefined);

              return (
                <div className="contact-row" key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    {href ? (
                      <a href={href} target={emailHref ? undefined : "_blank"} rel="noreferrer">
                        {row.value}
                      </a>
                    ) : row.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
    </>
  );
}
