import type { EducationItem } from "./types";

export const education: EducationItem[] = [
  {
    id: "phd",
    degree: "PhD",
    field: "[FIELD / PROGRAM]",
    institution: "[UNIVERSITY / INSTITUTION]",
    location: "[CITY, COUNTRY]",
    period: "[YEAR–YEAR]",
    details: "[DISSERTATION TITLE, SUPERVISOR, OR RELEVANT DETAILS]",
  },
  {
    id: "visiting",
    degree: "Visiting / Joint Training",
    field: "[PROGRAM OR RESEARCH AREA]",
    institution: "[HOST UNIVERSITY / INSTITUTION]",
    location: "[CITY, COUNTRY]",
    period: "[YEAR–YEAR]",
    details: "[HOST SUPERVISOR OR RESEARCH FOCUS]",
  },
  {
    id: "master",
    degree: "Master",
    field: "[FIELD / PROGRAM]",
    institution: "[UNIVERSITY / INSTITUTION]",
    location: "[CITY, COUNTRY]",
    period: "[YEAR–YEAR]",
  },
  {
    id: "bachelor",
    degree: "Bachelor",
    field: "[FIELD / PROGRAM]",
    institution: "[UNIVERSITY / INSTITUTION]",
    location: "[CITY, COUNTRY]",
    period: "[YEAR–YEAR]",
  },
];
