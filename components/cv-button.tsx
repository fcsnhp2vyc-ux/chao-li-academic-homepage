import { profile } from "@/data/profile";

export function CvButton({ compact = false }: { compact?: boolean }) {
  return profile.cv.available ? (
    <a className={`button button-primary ${compact ? "button-compact" : ""}`} href={profile.cv.path} download>
      Download CV <span aria-hidden="true">↓</span>
    </a>
  ) : (
    <span
      className={`button button-primary is-disabled ${compact ? "button-compact" : ""}`}
      aria-disabled="true"
      title="Add public/cv/Chao_Li_CV.pdf and set cv.available to true in data/profile.ts"
    >
      Download CV <span aria-hidden="true">↓</span>
    </span>
  );
}
