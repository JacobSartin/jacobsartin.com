import { createFileRoute, Link } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";
import article from "./-deployment.project.md";

export const Route = createFileRoute("/projects/this-site/")({
  head: () => projectHead("/projects/this-site"),
  component: ThisSite,
});

function ThisSite() {
  return (
    <ProjectTemplate
      title="This Site"
      subtitle="A prerendered React portfolio built with TanStack Start and hosted at home."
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
