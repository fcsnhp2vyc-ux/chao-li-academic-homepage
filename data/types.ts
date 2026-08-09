export type LocalizedText = {
  en: string;
  zh?: string;
};

export type LinkValue = {
  label: string;
  value: string;
};

export type EducationItem = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location?: string;
  period: string;
  details?: string;
};

export type Publication = {
  id: string;
  title: string;
  authors: string[];
  year: number | string;
  journal: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  pdf?: string;
  code?: string;
  data?: string;
  bibtex?: string;
  firstAuthor?: boolean;
  correspondingAuthor?: boolean;
  keywords: string[];
  topics: string[];
  status: "Published" | "In press" | "Under review" | "Working paper" | "Placeholder";
  selected: boolean;
};

export type Project = {
  id: string;
  title: string;
  time: string;
  role: string;
  description: string;
  methods: string[];
  outputs: string[];
  relatedPublicationIds: string[];
  images: Array<{ src: string; alt: string }>;
  selected: boolean;
};

export type ResearchTheme = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  question: string;
  methods: string[];
  figure?: { src: string; alt: string; available: boolean };
  relatedPublicationIds: string[];
};

export type Resource = {
  id: string;
  type: "Code" | "Model" | "MATLAB" | "Protocol" | "Dataset" | "Material";
  title: string;
  description: string;
  url?: string;
  available: boolean;
};
