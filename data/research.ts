import type { ResearchTheme } from "./types";

export const researchThemes: ResearchTheme[] = [
  {
    id: "evacuation-networks",
    number: "01",
    title: "Evacuation Networks & Sub-Safety Zones",
    shortTitle: "Network & Safe-zone Design",
    summary:
      "Evacuation-network and sub-safety-zone design for multi-level, deep underground environments.",
    question:
      "How can evacuation networks, transfer spaces, and temporary safe zones be configured to improve safety in complex underground systems?",
    methods: ["Evacuation network design", "Node-importance analysis", "Sub-safety-zone planning"],
    figure: {
      src: "/images/research/evacuation-networks.jpg",
      alt: "Representative figure for evacuation-network and sub-safety-zone research",
      available: false,
    },
    relatedPublicationIds: [
      "yang-2026-sub-safety-zones-elevators",
      "peng-2025-horizontal-channel-width",
      "jiang-2024-sub-safety-zone-site-selection",
    ],
  },
  {
    id: "pedestrian-modelling",
    number: "02",
    title: "Pedestrian Evacuation Modelling",
    shortTitle: "Evacuation Modelling",
    summary:
      "Computational models of pedestrian movement, interaction, panic behaviour, visibility, and fire-evacuation coupling.",
    question:
      "Which behavioural and environmental mechanisms are necessary to reproduce evacuation dynamics across fire, earthquake, smoke, and crowding scenarios?",
    methods: ["Cellular automata", "FDS-coupled modelling", "Behavioural mechanism modelling"],
    figure: {
      src: "/images/research/pedestrian-modelling.jpg",
      alt: "Representative figure for pedestrian evacuation modelling",
      available: false,
    },
    relatedPublicationIds: [
      "li-2024-karamay-fire-evacuation",
      "li-2024-earthquake-emergency-avoidance",
      "li-2024-fds-ca-trampling",
      "huo-2022-obstacles-visual-view",
    ],
  },
  {
    id: "underground-safety",
    number: "03",
    title: "Underground Space / Metro Station Safety",
    shortTitle: "Underground Safety",
    summary:
      "Evacuation dynamics, facilities, and spatial design in full-size metro stations and deep underground spaces.",
    question:
      "How do multi-level layouts, channels, elevators, staircases, and safe zones influence evacuation performance underground?",
    methods: ["Full-scale experiments", "Spatial-layout analysis", "Evacuation performance assessment"],
    figure: {
      src: "/images/research/underground-safety.jpg",
      alt: "Representative figure for underground-space and metro-station safety",
      available: false,
    },
    relatedPublicationIds: [
      "li-2025-full-size-subway-station",
      "yang-2026-sub-safety-zones-elevators",
      "peng-2025-horizontal-channel-width",
    ],
  },
  {
    id: "vr-experiments",
    number: "04",
    title: "VR & Evacuation Experiments",
    shortTitle: "Human Behaviour",
    summary:
      "Immersive virtual-reality and full-scale experiments for observing emergency response and pedestrian evacuation dynamics.",
    question:
      "How do people respond to emergency conditions and underground environments, and how can experimental evidence improve evacuation models?",
    methods: ["Immersive virtual reality", "Full-scale field experiments", "Behavioural response analysis"],
    figure: {
      src: "/images/research/vr-experiments.jpg",
      alt: "Representative figure for virtual-reality and evacuation experiments",
      available: false,
    },
    relatedPublicationIds: [
      "wang-2025-immersive-vr-underground",
      "li-2025-full-size-subway-station",
      "yang-2026-sub-safety-zones-elevators",
    ],
  },
];
