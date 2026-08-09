import type { ResearchTheme } from "./types";

export const researchThemes: ResearchTheme[] = [
  {
    id: "adaptive-guidance",
    number: "01",
    title: "Adaptive Dynamic Evacuation Guidance",
    shortTitle: "Dynamic Guidance",
    summary:
      "Adaptive guidance strategies that respond to changing crowd and hazard conditions during evacuation.",
    question:
      "How can route guidance update in real time while remaining safe, understandable, and robust under uncertainty?",
    methods: ["Dynamic path planning", "Real-time simulation", "Decision modelling"],
    figure: {
      src: "/images/research/adaptive-guidance.jpg",
      alt: "Representative figure for adaptive evacuation guidance",
      available: false,
    },
    relatedPublicationIds: ["publication-01"],
  },
  {
    id: "pedestrian-modelling",
    number: "02",
    title: "Pedestrian Evacuation Modelling",
    shortTitle: "Evacuation Modelling",
    summary:
      "Computational representations of pedestrian movement, interaction, and collective evacuation dynamics.",
    question:
      "Which behavioural mechanisms are essential for models to reproduce realistic movement and route-choice patterns?",
    methods: ["Cellular automata", "Agent-based modelling", "Model calibration"],
    figure: {
      src: "/images/research/pedestrian-modelling.jpg",
      alt: "Representative figure for pedestrian evacuation modelling",
      available: false,
    },
    relatedPublicationIds: ["publication-02"],
  },
  {
    id: "underground-safety",
    number: "03",
    title: "Underground Space / Metro Station Safety",
    shortTitle: "Underground Safety",
    summary:
      "Evacuation and risk questions in metro stations and other spatially complex underground environments.",
    question:
      "How do constrained visibility, multi-level layouts, and bottlenecks influence evacuation performance and guidance design?",
    methods: ["Scenario analysis", "Network modelling", "Safety assessment"],
    figure: {
      src: "/images/research/underground-safety.jpg",
      alt: "Representative figure for underground-space safety",
      available: false,
    },
    relatedPublicationIds: [],
  },
  {
    id: "vr-eye-tracking",
    number: "04",
    title: "VR & Eye-Tracking Experiments",
    shortTitle: "Human Behaviour",
    summary:
      "Controlled experiments for observing attention, decision-making, and movement in evacuation scenarios.",
    question:
      "How do people perceive guidance and environmental cues, and how can those observations improve behavioural models?",
    methods: ["Virtual reality", "Eye tracking", "Behavioural experiments"],
    figure: {
      src: "/images/research/vr-eye-tracking.jpg",
      alt: "Representative figure for VR and eye-tracking experiments",
      available: false,
    },
    relatedPublicationIds: ["publication-03"],
  },
];
