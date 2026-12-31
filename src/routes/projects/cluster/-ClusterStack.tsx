import "./-cluster.css";

/** Illustrates the three software layers independently of the physical node count. */
export default function ClusterStack() {
  return (
    <svg
      className="cluster-illustration"
      viewBox="0 0 310 340"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="rack-top" x2="0.75" y2="1">
          <stop style={{ stopColor: "var(--surface-raised)" }} />
          <stop offset="1" style={{ stopColor: "var(--cluster-tint)" }} />
        </linearGradient>
        <g id="rack-tray">
          <path
            d="M30 0v12q0 4 5 6l112 53q8 4 16 0l112-53q5-2 5-6V0"
            fill="var(--cluster-side)"
          />
          <path
            d="M155 60v12m0-12L30 0v12q0 4 5 6l112 53q4 2 8 2"
            fill="var(--cluster-tint)"
          />
          <path
            d="M35-6 147-59q8-4 16 0L275-6q10 6 0 12L163 59q-8 4-16 0L35 6Q25 0 35-6Z"
            fill="url(#rack-top)"
          />
          <path d="m49 0 106-50L261 0 155 50Z" opacity=".38" />
        </g>
        <g id="rack-window">
          <rect width="57" height="44" rx="5" fill="var(--surface)" />
          <path d="M0 11h57" />
          <path d="M7 5.5h.1m5 0h.1m5 0h.1" strokeWidth="2.5" />
        </g>
      </defs>
      <g strokeWidth="1.5">
        {/* The machine layer, with recessed air vents on the front edge. */}
        <path
          d="m30 236 125 58 125-58v27q0 4-6 7l-111 52q-8 4-16 0L36 270q-6-3-6-7Z"
          fill="var(--cluster-side)"
        />
        <use href="#rack-tray" y="226" />
        <path d="M155 298v26m-106-66 43 20m-43-15 43 20m83 21 78-37" />
        <path d="m121 296 .1 0m8 4h.1m8 4h.1" strokeWidth="4" />
        <path d="m65 209 90 43 90-43M94 196l61 29 61-29" opacity=".55" />
        <path
          d="M59 14v160m192-160v160"
          transform="translate(0 66)"
          strokeDasharray="3 5"
          opacity=".5"
        />
        <use href="#rack-tray" y="151" />
        {/* Workloads connected across the middle layer. */}
        <path d="m91 157 64 30 64-30m-64 30v-26" strokeWidth="2" />
        {[91, 155, 219].map((x) => (
          <g key={x} transform={`translate(${x} ${x === 155 ? 148 : 154})`}>
            <path
              d="M-19-11 0-20 19-11V6L0 15-19 6Z"
              fill="var(--cluster-side)"
            />
            <path d="M-19-11 0-2 19-11 0-20Z" fill="var(--cluster-tint)" />
            <path d="M0-2v17" />
          </g>
        ))}
        <use href="#rack-tray" y="68" />
        <g transform="translate(59 59) skewY(25)">
          <use href="#rack-window" />
          <path d="m11 20 8 7-8 7m14 0h10" strokeWidth="2" />
        </g>
        <g transform="translate(194 85) skewY(-25)">
          <use href="#rack-window" />
          <path d="M28 17 39 21q0 11-11 17-11-6-11-17Z" />
          <path d="m24 27 3 3 6-6" strokeWidth="2" />
        </g>
        <g transform="translate(121 25) scale(1.2)">
          <use href="#rack-window" />
          <path d="M9 19h12v16H9Zm18 0h20m-20 8h20m-20 8h10" />
        </g>
      </g>
    </svg>
  );
}
