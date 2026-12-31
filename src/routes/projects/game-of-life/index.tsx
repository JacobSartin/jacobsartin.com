import { createFileRoute } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";
import { cards } from "@/projects/cards";

const project = cards["/projects/game-of-life"];

export const Route = createFileRoute("/projects/game-of-life/")({
  head: () => projectHead(project),
  component: GameOfLifePage,
});

function GameOfLifePage() {
  return (
    <ProjectTemplate
      {...project}
      liveUrl="https://life.jacobsartin.com"
      sourceUrl="https://github.com/JacobSartin/GameOfLife"
    >
      <p>
        I compiled the simulation to WebAssembly and turned it into a web app.
      </p>
    </ProjectTemplate>
  );
}
