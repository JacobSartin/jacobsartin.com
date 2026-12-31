import { createFileRoute, Link } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";
import article from "./-deployment.project.md";
import { cards } from "@/projects/cards";

const project = cards["/projects/this-site"];

export const Route = createFileRoute("/projects/this-site/")({
  head: () => projectHead(project),
  component: ThisSite,
});

function ThisSite() {
  return (
    <ProjectTemplate
      {...project}
      sourceUrl="https://github.com/JacobSartin/jacobsartin.com"
    >
      <div
        className="site-writeup"
        dangerouslySetInnerHTML={{ __html: article }}
      />
      <Link className="text-link" to="/projects/cluster">
        Explore the homelab →
      </Link>
    </ProjectTemplate>
  );
}
