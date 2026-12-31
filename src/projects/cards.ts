import type { FileRouteTypes } from "@/routeTree.gen";

export type ProjectPath = Extract<FileRouteTypes["to"], `/projects/${string}`>;

export interface Project {
  title: string;
  subtitle: string;
}

// Plain text only. The route heads use this data before the grid is loaded.
export const cards: Record<ProjectPath, Project> = {
  "/projects/cluster": {
    title: "Kubernetes Homelab",
    subtitle:
      "The site you’re reading runs on a Kubernetes cluster I manage at home.",
  },
  "/projects/this-site": {
    title: "This Site",
    subtitle:
      "A prerendered React portfolio built with TanStack Start and hosted at home.",
  },
  "/projects/smesh-vpn": {
    title: "Smesh VPN",
    subtitle: "A Go prototype for direct connections between Linux peers.",
  },
  "/projects/game-of-life": {
    title: "Game of Life",
    subtitle: "A Java simulation of Conway’s cellular automaton.",
  },
  "/projects/solitaire": {
    title: "Solitaire",
    subtitle: "A point-and-click card game built with React and TypeScript.",
  },
};
