import { createFileRoute } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";

export const Route = createFileRoute("/projects/game-of-life/")({
  head: () => projectHead("/projects/game-of-life"),
  component: GameOfLifePage,
});

function GameOfLifePage() {
  return (
    <ProjectTemplate
      title="Game of Life"
      subtitle="A Java simulation of Conway’s cellular automaton."
      liveUrl="https://life.jacobsartin.com"
      sourceUrl="https://github.com/JacobSartin/GameOfLife"
    >
      <p>
        I compiled the simulation to WebAssembly and turned it into a web app.
      </p>
    </ProjectTemplate>
  );
}
