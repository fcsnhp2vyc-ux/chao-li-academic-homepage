import { isPlaceholder, isPublicUrl } from "@/lib/content";
import type { LinkValue } from "@/data/types";

export function SocialLinks({ links }: { links: LinkValue[] }) {
  return (
    <div className="social-links" aria-label="Academic and social profiles">
      {links.map((link) => {
        const isEmail = link.label === "Email" && !isPlaceholder(link.value);
        const href = isEmail ? `mailto:${link.value}` : isPublicUrl(link.value) ? link.value : undefined;

        return href ? (
          <a key={link.label} href={href} target={isEmail ? undefined : "_blank"} rel="noreferrer">
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span key={link.label} className="placeholder-link" title={link.value}>
            {link.label}
          </span>
        );
      })}
    </div>
  );
}
