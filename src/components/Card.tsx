import { Link } from "@tanstack/react-router";
import type { Project, ProjectPath } from "@/projects/cards";
import Icon from "./Icon";
import type { IconDefinition } from "./icons";

interface Props extends Project {
  icon: IconDefinition;
  link: ProjectPath;
}

export default function Card({ icon, title, subtitle, link }: Props) {
  const featured = link === "/projects/cluster";
  const className = featured ? "card featured-project" : "card";

  return (
    <Link to={link} className={className}>
      <div className="card-content">
        <div className="card-image">
          <Icon icon={icon} />
        </div>
        <div className="card-info">
          {featured && <span className="card-kicker">Featured project</span>}
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <span className="card-arrow" aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}
