import type { CardData } from "@/components/Card";
import {
  diamondIcon,
  fileIcon,
  kubernetesIcon,
  networkWiredIcon,
  tableCellsIcon,
} from "@/components/icons";

// One card per project page under /projects.
export const cards: CardData[] = [
  {
    title: "Kubernetes Homelab",
    subtitle:
      "The site you’re reading runs on a Kubernetes cluster I manage at home.",
    icon: kubernetesIcon,
    link: "/projects/cluster",
  },
  {
    title: "This Site",
    subtitle:
      "A prerendered React portfolio built with TanStack Start and hosted at home.",
    icon: fileIcon,
    link: "/projects/this-site",
  },
  {
    title: "Smesh VPN",
    subtitle: "A Go prototype for direct connections between Linux peers.",
    icon: networkWiredIcon,
    link: "/projects/smesh-vpn",
  },
  {
    title: "Game of Life",
    subtitle: "A Java simulation of Conway’s cellular automaton.",
    icon: tableCellsIcon,
    link: "/projects/game-of-life",
  },
  {
    title: "Solitaire",
    subtitle: "A point-and-click card game built with React and TypeScript.",
    icon: diamondIcon,
    link: "/projects/solitaire",
  },
];
