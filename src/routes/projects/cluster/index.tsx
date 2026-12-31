import { createFileRoute, Link } from "@tanstack/react-router";
import ProjectTemplate from "@/components/ProjectTemplate";
import { cards } from "@/projects/cards";
import { projectHead } from "@/utils/head";
import ClusterStack from "./-ClusterStack";
import StorageExample from "./-StorageExample";

const project = cards["/projects/cluster"];
const source = "https://github.com/JacobSartin/cluster";
const cluster = `${source}/blob/main/clusters/main`;
const apps = `${cluster}/kubernetes/apps`;

export const Route = createFileRoute("/projects/cluster/")({
  head: () => projectHead(project),
  component: ClusterPage,
});

function ClusterPage() {
  return (
    <ProjectTemplate {...project} sourceUrl={source}>
      <figure className="cluster-stack">
        <ClusterStack />
        <figcaption>
          <dl>
            <dt>Applications</dt>
            <dd>
              I host this site and tools like Stirling PDF. I also keep{" "}
              <a href={`${apps}/games/kustomization.yaml`}>
                game server configurations
              </a>{" "}
              for Minecraft, Factorio and Assetto Corsa.
            </dd>
            <dt>Networking</dt>
            <dd>
              Public requests for this page reach Traefik through a{" "}
              <a href={`${apps}/cloudflared/app/config/config.yaml`}>
                Cloudflare Tunnel
              </a>
              . Traefik uses the hostname to route them to Static Web Server.
            </dd>
            <dt>Talos Linux</dt>
            <dd>
              I manage each machine through the Talos API. Kubernetes groups
              containers into pods and decides which machine runs each one.
            </dd>
          </dl>
        </figcaption>
      </figure>

      <h2>Which comes first, Cilium or Flux?</h2>
      <p>
        Flux watches the <code>main</code> branch of my cluster repository and
        applies changes to Kubernetes. That includes updates to Cilium, which
        connects pods to the network. Flux itself runs in pods, so on a fresh
        cluster I need to get Cilium running first.
      </p>
      <p>
        I bring up the cluster with four Helm charts. The{" "}
        <a href={`${source}/blob/main/README.md#bootstrap`}>
          Prometheus resource definitions
        </a>{" "}
        come first because both Cilium and the Flux Operator create{" "}
        <code>ServiceMonitor</code> objects. Once Kubernetes recognizes that
        type, I install Cilium, the Flux Operator and a Flux instance, in that
        order. Flux then takes over all four releases.
      </p>
      <p>
        When I change a sensitive setting, a pre-commit hook encrypts the value
        with SOPS. Inside the cluster,{" "}
        <a href={`${cluster}/flux-entry/ks.yaml`}>
          Flux decrypts those settings
        </a>{" "}
        before it configures the chart repositories and deploys the applications
        that use them.
      </p>

      <h2>What survives a pod replacement?</h2>
      <p>
        If Kubernetes replaces the pod serving this page, I can get every file
        back from Git. The same approach would start a fresh game of Factorio.
        To keep the factory, I need the save file.
      </p>
      <StorageExample appsUrl={apps} />
      <p>
        For Factorio, I use a{" "}
        <a href="https://kubernetes.io/docs/concepts/storage/persistent-volumes/">
          PersistentVolumeClaim (PVC)
        </a>{" "}
        to request storage from <a href="https://longhorn.io/">Longhorn</a>. To
        recover a deleted or damaged save, I also run{" "}
        <a href={`${apps}/games/factorio/app/storage.yaml`}>daily backups</a>{" "}
        with VolSync and restic.
      </p>
      <p>
        Each volume is one more thing to configure and troubleshoot. I’ve run
        into enough reliability issues with Longhorn that I try to keep
        applications stateless when I can. That’s why each new Static Web Server
        pod uses{" "}
        <a href={`${apps}/static-web-server/app/values.yaml#L20-L32`}>
          git-sync
        </a>{" "}
        to download this site from GitHub at startup. It’s an extra download,
        but it saves me from managing a volume for files I already have in Git.
      </p>
      <p>
        Authelia stores login sessions across three Valkey pods. I wrote a{" "}
        <a href={`${cluster}/kubernetes/core/auth/authelia/app/valkey.sh`}>
          Valkey startup script
        </a>{" "}
        so a replacement pod can find the current primary and join as a replica.
        If the primary has failed, the script waits for{" "}
        <a href="https://valkey.io/topics/sentinel/">Sentinel</a> to promote a
        surviving replica. That lets the pods coordinate without a PVC. If I
        lose all three pods at once, I lose the sessions too.
      </p>

      <Link className="text-link" to="/projects/this-site">
        How I deploy this site <span aria-hidden="true">→</span>
      </Link>
    </ProjectTemplate>
  );
}
