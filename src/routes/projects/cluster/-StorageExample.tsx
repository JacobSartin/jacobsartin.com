import { useState } from "react";

const stages = [
  {
    label: "Running",
    website:
      "git-sync checks the site branch every minute. The web server reads from a temporary directory in the pod.",
    factorio:
      "The game writes its saves to a Longhorn volume mounted at /factorio/saves.",
  },
  {
    label: "Removed",
    website:
      "Kubernetes discards the temporary directory. The published files are still in Git.",
    factorio:
      "Kubernetes detaches the volume. The save files stay on it even with no game server running.",
  },
  {
    label: "New pod",
    website:
      "git-sync downloads the published files into a new directory. The web server reads from that copy.",
    factorio:
      "The new pod mounts the same volume. Factorio loads the most recent save and the factory resumes production.",
  },
];

export default function StorageExample({ appsUrl }: { appsUrl: string }) {
  const [stage, setStage] = useState(stages[0]);

  return (
    <fieldset className="storage-example">
      <legend>Pod replacement example</legend>
      <div className="storage-stages">
        {stages.map((step) => (
          <button
            type="button"
            key={step.label}
            aria-pressed={stage === step}
            onClick={() => setStage(step)}
          >
            {step.label}
          </button>
        ))}
      </div>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>
            <a href={`${appsUrl}/static-web-server/app/values.yaml`}>
              Web server
              <span className="sr-only"> configuration on GitHub</span>
            </a>
          </dt>
          <dd>{stage.website}</dd>
        </div>
        <div>
          <dt>
            <a href={`${appsUrl}/games/factorio/app/values.yaml`}>
              Factorio
              <span className="sr-only"> configuration on GitHub</span>
            </a>
          </dt>
          <dd>{stage.factorio}</dd>
        </div>
      </dl>
    </fieldset>
  );
}
