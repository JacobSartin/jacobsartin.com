import { createFileRoute } from "@tanstack/react-router";
import ProjectsPage from "@/projects/page";
import { pageHead } from "@/utils/head";

export const Route = createFileRoute("/projects/")({
  head: () => pageHead("Projects", "Explore Jacob Sartin’s personal projects."),
  component: ProjectsPage,
});
