import { Link } from "@tanstack/react-router";
import type { FileRouteTypes } from "@/routeTree.gen";
import Icon from "./Icon";
import type { IconDefinition } from "./icons";
import "@/projects/projects.css";

type InternalProjectRoute = Extract<FileRouteTypes["to"], `/projects${string}`>;
type ExternalProjectLink = `http://${string}` | `https://${string}`;
type ProjectLink = InternalProjectRoute | ExternalProjectLink;

function isExternalProjectLink(link: ProjectLink): link is ExternalProjectLink {
  return link.startsWith("http://") || link.startsWith("https://");
}

export type CardData = {
  icon: IconDefinition;
  title: string;
  subtitle: string;
  link?: ProjectLink;
  handleClick?: () => void;
};

export default function Card({
  icon,
  title,
  subtitle,
  link,
  handleClick,
}: CardData) {
  const featured = link === "/projects/cluster";
  const className = featured ? "card featured-project" : "card";
  const content = (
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
  );

  // If the card has a destination, render it as a link card
  if (link) {
    if (isExternalProjectLink(link)) {
      return (
        <a
          key={title}
          href={link}
          className={className}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }

    return (
      <Link key={title} to={link} className={className}>
        {content}
      </Link>
    );
  }

  // Otherwise render a button with any action attached
  return (
    <button
      key={title}
      type="button"
      className={className}
      onClick={handleClick}
    >
      {content}
    </button>
  );
}
