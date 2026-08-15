import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "nsfc-52278005",
    title:
      "Multi-level Deep Underground Space Stereoscopic Evacuation Network Guided by Sub-Safety Zones",
    time: "2022-2026",
    role: "Main researcher",
    description:
      "National Natural Science Foundation of China General Project (52278005) on evacuation-network design for multi-level deep underground spaces guided by sub-safety zones.",
    methods: [
      "Evacuation network design",
      "Sub-safety-zone planning",
      "Deep underground space analysis",
    ],
    outputs: ["Research contributions on sub-safety-zone design and evacuation networks"],
    relatedPublicationIds: [
      "yang-2026-sub-safety-zones-elevators",
      "peng-2025-horizontal-channel-width",
      "jiang-2024-sub-safety-zone-site-selection",
    ],
    images: [],
    selected: true,
  },
  {
    id: "nsfc-52072286",
    title:
      "Spatiotemporal Modelling of Large-scale Urban Evacuation Transfer and Refuge Resettlement",
    time: "2021-2024",
    role: "Participant",
    description:
      "National Natural Science Foundation of China General Project (52072286) addressing large-scale urban evacuation transfer and refuge resettlement for disaster response.",
    methods: [
      "Spatiotemporal modelling",
      "Evacuation transfer analysis",
      "Refuge resettlement planning",
    ],
    outputs: ["Research participation in urban evacuation and refuge-resettlement modelling"],
    relatedPublicationIds: [],
    images: [],
    selected: false,
  },
  {
    id: "whut-independent-fund-2021",
    title:
      "Cellular Automata Model for Personnel Evacuation Considering Obstacle Height and Vision",
    time: "2021-2022",
    role: "Project leader",
    description:
      "Independent Fund Innovation Project of Wuhan University of Technology studying how obstacle height and visual conditions affect personnel evacuation.",
    methods: ["Cellular automata", "Visual-field modelling", "Obstacle-height analysis"],
    outputs: ["Project leadership and evacuation-model development"],
    relatedPublicationIds: ["huo-2022-obstacles-visual-view"],
    images: [],
    selected: true,
  },
  {
    id: "nsfc-51808422",
    title:
      "Crowd Evacuation Mechanisms and Control Strategies in Urban Subway-station Staircases",
    time: "2019-2021",
    role: "Main researcher",
    description:
      "National Natural Science Foundation of China Youth Fund Project (51808422) on crowd evacuation mechanisms and control strategies in the staircase areas of urban subway stations.",
    methods: [
      "Evacuation mechanism analysis",
      "Staircase evacuation modelling",
      "Control-strategy development",
    ],
    outputs: ["Research contributions on urban subway-station staircase evacuation"],
    relatedPublicationIds: ["li-2025-full-size-subway-station"],
    images: [],
    selected: false,
  },
  {
    id: "national-key-rd-2018yfc0807000",
    title: "National Emergency Platform Construction Technology Research and Demonstration",
    time: "2018-2021",
    role: "Participant",
    description:
      "National 13th Five-Year Plan Key R&D Project (2018YFC0807000) on emergency-platform construction technology research and application demonstration.",
    methods: ["Emergency-platform technology research", "Application demonstration"],
    outputs: ["Research participation in national emergency-platform technology development"],
    relatedPublicationIds: [],
    images: [],
    selected: false,
  },
];

export const selectedProjects = projects.filter((project) => project.selected);
