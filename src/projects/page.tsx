import "./projects.css";
import ProjectCards from "./ProjectCards";

export default function ProjectsPage() {
  return (
    <section className="container container-md">
      <div className="header">
        <h1>Projects</h1>
        <div className="divider" aria-hidden="true" />
      </div>
      <ProjectCards />
    </section>
  );
}
