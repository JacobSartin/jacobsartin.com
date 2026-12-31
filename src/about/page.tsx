import { Link } from "@tanstack/react-router";
import Icon from "@/components/Icon";
import {
  catIcon,
  footballIcon,
  gamepadIcon,
  personHikingIcon,
} from "@/components/icons";
import "./about.css";

export default function AboutPage() {
  return (
    <section className="container container-sm">
      <div className="header">
        <h1>About Me</h1>
        <div className="divider" aria-hidden="true" />
        <p className="subheader">
          I’m <span className="highlight">Jacob Sartin</span>. I graduated from
          Bradley University in 2026 with a B.S. in computer science and a
          concentration in software & web security.
        </p>
      </div>

      <div className="content-card">
        <p>
          I gravitate toward backend development, DevOps, and systems
          programming. I run a{" "}
          <Link className="text-link" to="/projects/cluster">
            Kubernetes cluster
          </Link>{" "}
          at home. It’s where I experiment with distributed systems and host
          this site, a VPN, and my developer tools amongst other things.
        </p>
        <p>
          I’m also interested in networking and cryptography. I like writing
          lower-level code in C++ and thinking about the low level details.
        </p>
        <p>
          I’ve built web apps, worked with databases, and done some basic
          graphics and game programming. I especially enjoy projects that give
          me a reason to learn a new programming language or try out a new
          technology. I'm always looking for cool new technologies and things to
          do with them.
        </p>

        <div className="interests">
          <h2>In my free time</h2>
          <p>I read tech blogs and spend time with family and friends.</p>
          <ul>
            <li>
              <Icon icon={gamepadIcon} />
              Gaming
            </li>
            <li>
              <Icon icon={footballIcon} />
              Football
            </li>
            <li>
              <Icon icon={personHikingIcon} />
              Outdoors
            </li>
            <li>
              <Icon icon={catIcon} />
              Pets
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
