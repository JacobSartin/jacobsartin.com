import { Link } from "@tanstack/react-router";
import Icon from "@/components/Icon";
import {
  brainIcon,
  certificateIcon,
  codeIcon,
  databaseIcon,
  laptopCodeIcon,
  toolsIcon,
} from "@/components/icons";
import "./skills.css";

export default function SkillsPage() {
  return (
    <section className="container container-sm">
      <div className="header">
        <h1>Technical Skills</h1>
        <div className="divider" aria-hidden="true" />
        <p className="subheader">
          I built{" "}
          <Link className="text-link" to="/projects/this-site">
            this site
          </Link>{" "}
          with React and TypeScript and host it on my{" "}
          <Link className="text-link" to="/projects/cluster">
            Kubernetes cluster
          </Link>
          . I also use C++ regularly for personal projects. For{" "}
          <Link className="text-link" to="/projects/smesh-vpn">
            Smesh VPN
          </Link>
          , I used Go to connect Linux machines.
        </p>
      </div>

      <dl className="content-card skill-list">
        <div>
          <dt>
            <Icon icon={codeIcon} />
            Languages
          </dt>
          <dd>Go, C++, TypeScript, Python, Java</dd>
        </div>
        <div>
          <dt>
            <Icon icon={toolsIcon} />
            Infrastructure
          </dt>
          <dd>
            Linux, Kubernetes, Flux, Docker, Git, GitHub Actions, CI/CD,
            OpenTofu/Terraform
          </dd>
        </div>
        <div>
          <dt>
            <Icon icon={laptopCodeIcon} />
            Web
          </dt>
          <dd>React, Node.js, Express, REST APIs</dd>
        </div>
        <div>
          <dt>
            <Icon icon={databaseIcon} />
            Databases
          </dt>
          <dd>PostgreSQL, MySQL</dd>
        </div>
        <div>
          <dt>
            <Icon icon={brainIcon} />
            Concepts
          </dt>
          <dd>
            Networking, Cryptography, System Design, Test-Driven Development
          </dd>
        </div>
        <div>
          <dt>
            <Icon icon={certificateIcon} />
            Certification
          </dt>
          <dd>CompTIA Security+</dd>
        </div>
      </dl>
    </section>
  );
}
