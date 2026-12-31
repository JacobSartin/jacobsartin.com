import { createFileRoute } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";
import { cards } from "@/projects/cards";

const project = cards["/projects/solitaire"];

export const Route = createFileRoute("/projects/solitaire/")({
  head: () => projectHead(project),
  component: Solitaire,
});

function Solitaire() {
  return (
    <ProjectTemplate {...project}>
      <p>
        Click a card to move it. The game tracks your score as you play through
        the deck.
      </p>
    </ProjectTemplate>
  );
}
