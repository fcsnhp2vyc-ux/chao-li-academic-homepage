import type { Resource } from "./types";

export const resources: Resource[] = [
  {
    id: "code",
    type: "Code",
    title: "Code repositories",
    description: "Reproducible implementations and analysis utilities.",
    available: false,
  },
  {
    id: "models",
    type: "Model",
    title: "Evacuation models",
    description: "Simulation models, calibration files, and examples.",
    available: false,
  },
  {
    id: "protocols",
    type: "Protocol",
    title: "Experimental protocols",
    description: "Study designs and documentation for behavioural experiments.",
    available: false,
  },
  {
    id: "datasets",
    type: "Dataset",
    title: "Research datasets",
    description: "Shareable data with supporting metadata and reuse guidance.",
    available: false,
  },
];
