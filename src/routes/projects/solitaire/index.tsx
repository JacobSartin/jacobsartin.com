import { createFileRoute } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";

export const Route = createFileRoute("/projects/solitaire/")({
  head: () => projectHead("/projects/solitaire"),
  component: Solitaire,
});

function Solitaire() {
  return (
    <ProjectTemplate
      title="Solitaire"
      subtitle="A point-and-click card game built with React and TypeScript."
    >
      <p>
        Click a card to move it. The game tracks your score as you play through
        the deck.
      </p>
    </ProjectTemplate>
  );
}
