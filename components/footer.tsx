import Link from "next/link";
import { navigation, profile, siteConfig } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{siteConfig.fullName}</p>
          <p className="footer-meta">{profile.role}</p>
          <p className="footer-meta">{profile.affiliation}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.slice(1).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-end">
          <p>Academic homepage · V0.1</p>
          <p>© {new Date().getFullYear()} Chao Li</p>
        </div>
      </div>
    </footer>
  );
}
