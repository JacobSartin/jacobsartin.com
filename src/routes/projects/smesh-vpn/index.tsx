import { createFileRoute } from "@tanstack/react-router";
import { projectHead } from "@/utils/head";
import ProjectTemplate from "@/components/ProjectTemplate";
import { cards } from "@/projects/cards";

const project = cards["/projects/smesh-vpn"];

export const Route = createFileRoute("/projects/smesh-vpn/")({
  head: () => projectHead(project),
  component: SmeshVpnPage,
});

function SmeshVpnPage() {
  return (
    <ProjectTemplate
      {...project}
      sourceUrl="https://github.com/JacobSartin/SMESH-VPN"
    >
      <p>
        A discovery server helps the machines on the VPN find each other. Once
        connected, the peers send traffic directly to one another.
      </p>
      <p>
        If a firewall blocks traffic between two peers, they can find each other
        through the server but can’t exchange data over the VPN.
      </p>
    </ProjectTemplate>
  );
}
