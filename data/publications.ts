import type { Publication } from "./types";

// Replace these clearly marked records with real publications. The page layout,
// selected section, author highlighting, and future filter fields update from here.
export const publications: Publication[] = [
  {
    id: "publication-01",
    title: "[REPRESENTATIVE PUBLICATION TITLE 01]",
    authors: ["[AUTHOR LIST — INCLUDE Chao Li AS A SEPARATE ITEM]"],
    year: "[YEAR]",
    journal: "[JOURNAL]",
    volume: "[VOLUME]",
    issue: "[ISSUE]",
    doi: "[DOI]",
    url: "[PUBLICATION URL]",
    pdf: "[PDF URL]",
    code: "[CODE URL]",
    data: "[DATA URL]",
    bibtex: "[BIBTEX ENTRY OR URL]",
    firstAuthor: false,
    correspondingAuthor: false,
    keywords: ["[KEYWORD]"],
    topics: ["Dynamic Guidance"],
    status: "Placeholder",
    selected: true,
  },
  {
    id: "publication-02",
    title: "[REPRESENTATIVE PUBLICATION TITLE 02]",
    authors: ["[AUTHOR LIST — INCLUDE Chao Li AS A SEPARATE ITEM]"],
    year: "[YEAR]",
    journal: "[JOURNAL]",
    doi: "[DOI]",
    url: "[PUBLICATION URL]",
    pdf: "[PDF URL]",
    keywords: ["[KEYWORD]"],
    topics: ["Pedestrian Evacuation Modelling"],
    status: "Placeholder",
    selected: true,
  },
  {
    id: "publication-03",
    title: "[REPRESENTATIVE PUBLICATION TITLE 03]",
    authors: ["[AUTHOR LIST — INCLUDE Chao Li AS A SEPARATE ITEM]"],
    year: "[YEAR]",
    journal: "[JOURNAL]",
    doi: "[DOI]",
    url: "[PUBLICATION URL]",
    keywords: ["[KEYWORD]"],
    topics: ["VR & Eye-Tracking Experiments"],
    status: "Placeholder",
    selected: true,
  },
];

export const selectedPublications = publications.filter(
  (publication) => publication.selected,
);
