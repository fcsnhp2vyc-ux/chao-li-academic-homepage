import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "project-01",
    title: "[CURRENT RESEARCH PROJECT TITLE]",
    time: "[START YEAR–PRESENT]",
    role: "[ROLE]",
    description:
      "[A concise project description: the problem, context, and intended contribution.]",
    methods: ["[METHOD 01]", "[METHOD 02]", "[METHOD 03]"],
    outputs: ["[OUTPUT / DELIVERABLE]"],
    relatedPublicationIds: ["publication-01"],
    images: [
      {
        src: "/images/projects/project-01.jpg",
        alt: "[PROJECT IMAGE DESCRIPTION]",
      },
    ],
    selected: true,
  },
  {
    id: "project-02",
    title: "[RESEARCH PROJECT TITLE 02]",
    time: "[YEAR–YEAR]",
    role: "[ROLE]",
    description:
      "[A concise project description: the problem, context, and intended contribution.]",
    methods: ["[METHOD 01]", "[METHOD 02]"],
    outputs: ["[OUTPUT / DELIVERABLE]"],
    relatedPublicationIds: ["publication-02"],
    images: [],
    selected: true,
  },
];

export const selectedProjects = projects.filter((project) => project.selected);
