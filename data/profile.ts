import type { LinkValue } from "./types";

export const siteConfig = {
  name: "Chao Li",
  fullName: "Chao Li / 李超",
  siteName: "Chao Li Academic Homepage",
  shortDescription:
    "Academic homepage of Chao Li, focused on pedestrian evacuation, computational modelling, underground-space safety, and evacuation experiments.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  keywords: [
    "Chao Li",
    "pedestrian evacuation",
    "evacuation modelling",
    "cellular automata",
    "fire evacuation",
    "underground space safety",
    "metro station evacuation",
    "virtual reality experiments",
  ],
};

export const profile = {
  name: "Chao Li",
  nameZh: "李超",
  initials: "CL",
  role: "PhD Candidate in Architecture · Special Research Student",
  affiliation: "Chongqing University · The University of Tokyo",
  location: "Tokyo, Japan",
  researchStatement:
    "I study pedestrian evacuation in buildings and complex underground spaces, combining computational modelling with full-scale and immersive virtual-reality experiments. My work examines evacuation dynamics, behavioural response, and safer evacuation-network and sub-safety-zone design.",
  biography:
    "Chao Li is a PhD candidate in Architecture at Chongqing University and a Special Research Student at the University of Tokyo. His research focuses on pedestrian evacuation, including cellular-automata modelling, coupled fire-evacuation simulation, full-scale metro-station experiments, immersive virtual reality, and safety design for deep underground spaces. His mentors are Tiejun Zhou and Claudio Feliciani.",
  profilePhoto: {
    src: "/images/profile.jpg",
    alt: "Portrait of Chao Li",
    available: true,
  },
  cv: {
    path: "/cv/Chao_Li_CV.pdf",
    available: true,
    updated: "August 2026",
  },
  email: "303319@whut.edu.cn",
};

export const socialLinks: LinkValue[] = [
  { label: "Google Scholar", value: "[GOOGLE SCHOLAR URL]" },
  { label: "ORCID", value: "[ORCID URL]" },
  { label: "GitHub", value: "https://github.com/fcsnhp2vyc-ux" },
  { label: "Email", value: "303319@whut.edu.cn" },
];

export const researchInterests = [
  {
    title: "Pedestrian Evacuation",
    description: "Movement patterns, emergency behaviour, and evacuation performance",
  },
  {
    title: "Evacuation Modelling",
    description: "Cellular automata, FDS coupling, and behavioural mechanisms",
  },
  {
    title: "Underground Space Safety",
    description: "Metro stations, deep underground networks, and sub-safety zones",
  },
  {
    title: "VR & Field Experiments",
    description: "Immersive virtual reality and full-scale evacuation studies",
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
