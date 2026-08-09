import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/data/profile";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Chao Li | Academic Homepage",
      template: "Chao Li | %s",
    },
    description: siteConfig.shortDescription,
    authors: [{ name: "Chao Li" }],
    creator: "Chao Li",
    keywords: siteConfig.keywords,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.siteName,
      title: "Chao Li | Academic Homepage",
      description: siteConfig.shortDescription,
      url: siteUrl,
      images: [
        {
          url: "/og.png",
          width: 1732,
          height: 909,
          alt: "Chao Li Academic Homepage",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Chao Li | Academic Homepage",
      description: siteConfig.shortDescription,
      images: ["/og.png"],
    },
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
