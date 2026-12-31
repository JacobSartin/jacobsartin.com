import React from "react";
import { Link } from "@tanstack/react-router";
import Icon from "./Icon";
import { githubIcon } from "./icons";
import type { Project } from "@/projects/cards";
import { arrowLeftIcon, externalLinkIcon } from "@/projects/templateIcons";
import "@/projects/template.css";

interface Props extends Project {
  children: React.ReactNode;
  liveUrl?: string;
  sourceUrl?: string;
}

export default function ProjectTemplate({
  title,
  subtitle,
  children,
  liveUrl,
  sourceUrl,
}: Props) {
  return (
    <section className="container container-sm">
      <div className="header">
        <Link
          to="/projects"
          className="project-back-link"
          activeOptions={{ exact: true }}
        >
          <Icon icon={arrowLeftIcon} />
          Projects
        </Link>
        <h1>{title}</h1>
        <div className="divider" aria-hidden="true" />
        <p className="subheader">{subtitle}</p>
        {(liveUrl || sourceUrl) && (
          <div className="project-template-actions">
            {liveUrl && (
              <a
                className="cta-button"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon icon={externalLinkIcon} />
                Open live site
              </a>
            )}
            {sourceUrl && (
              <a
                className="cta-button secondary"
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon icon={githubIcon} />
                View on GitHub
              </a>
            )}
          </div>
        )}
      </div>
      <article className="content-card project-template-content">
        {children}
      </article>
    </section>
  );
}
