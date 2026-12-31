import { Link } from "@tanstack/react-router";
import Icon from "@/components/Icon";
import { folderOpenIcon, userIcon } from "@/components/icons";
import "./home.css";

export default function HomePage() {
  return (
    <section className="hero grid-backdrop">
      <div className="hero-inner">
        <span className="hero-prompt" aria-hidden="true">
          <span className="prompt-char">$</span> whoami
        </span>
        <h1 className="hero-name">Jacob Sartin</h1>
        <h2 className="hero-role">
          Software Developer
          <span className="cursor" aria-hidden="true" />
        </h2>
        <p className="hero-description">
          I build web apps, backend services and the tools that keep them
          running. This site runs on a{" "}
          <Link className="text-link" to="/projects/cluster">
            Kubernetes cluster
          </Link>{" "}
          I manage at home.
        </p>
        <p className="hero-description">
          I graduated from Bradley University in 2026 with a B.S. in computer
          science. I’m looking for my first full-time role in software or
          infrastructure engineering.
        </p>
        <div className="cta-buttons">
          <Link to="/projects" className="cta-button">
            <Icon icon={folderOpenIcon} />
            View Projects
          </Link>
          <Link to="/about" className="cta-button secondary">
            <Icon icon={userIcon} />
            About Me
          </Link>
        </div>
      </div>
    </section>
  );
}
