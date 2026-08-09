import type { LinkValue } from "./types";

export const siteConfig = {
  name: "Chao Li",
  fullName: "Chao Li / 李超",
  siteName: "Chao Li Academic Homepage",
  shortDescription:
    "Academic homepage of Chao Li, focused on evacuation modelling, adaptive guidance, human behaviour, and underground-space safety.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  keywords: [
    "Chao Li",
    "evacuation modelling",
    "dynamic evacuation guidance",
    "pedestrian simulation",
    "underground space safety",
    "VR experiments",
    "eye tracking",
  ],
};

export const profile = {
  name: "Chao Li",
  nameZh: "李超",
  initials: "CL",
  role: "[CURRENT ACADEMIC POSITION]",
  affiliation: "[DEPARTMENT · UNIVERSITY / INSTITUTION]",
  location: "[CITY, COUNTRY]",
  researchStatement: "[RESEARCH STATEMENT — 2–3 concise sentences]",
  biography:
    "[BIOGRAPHY — a short academic introduction covering current position, research focus, and broader motivation.]",
  profilePhoto: {
    src: "/images/profile.jpg",
    alt: "Portrait of Chao Li",
    available: false,
  },
  cv: {
    path: "/cv/Chao_Li_CV.pdf",
    available: false,
    updated: "[MONTH YEAR]",
  },
  email: "[EMAIL ADDRESS]",
};

export const socialLinks: LinkValue[] = [
  { label: "Google Scholar", value: "[GOOGLE SCHOLAR URL]" },
  { label: "ORCID", value: "[ORCID URL]" },
  { label: "GitHub", value: "[GITHUB URL]" },
  { label: "Email", value: "[EMAIL ADDRESS]" },
];

export const researchInterests = [
  {
    title: "Evacuation Modelling",
    description: "Cellular automata and pedestrian simulation",
  },
  {
    title: "Dynamic Guidance",
    description: "Adaptive evacuation path planning",
  },
  {
    title: "Human Behaviour",
    description: "Field experiments, VR and eye tracking",
  },
  {
    title: "Underground Space Safety",
    description: "Metro stations and complex underground environments",
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];
