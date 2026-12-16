/**
 * Static stand-in for the hero sculpture: used when WebGL is unavailable or
 * the visitor prefers reduced motion. Same palette, same composition, no JS.
 */
export function PipelineDiagram() {
  return (
    <div className="flex h-full min-h-[300px] items-center justify-center px-6 py-8">
      <svg
        viewBox="0 0 520 360"
        className="h-auto w-full max-w-[520px]"
        role="img"
        aria-label="Abstract rendering of a glass sphere with a chrome core and three metal orbits, beside the labels GitHub, Jenkins, Docker and AWS."
      >
        <defs>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.85" />
            <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glass" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="46%" stopColor="var(--color-accent)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--color-bg)" stopOpacity="0.9" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e6e8f0" stopOpacity="0.75" />
            <stop offset="45%" stopColor="var(--color-accent)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--color-accent-2)" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#8c90a0" />
            <stop offset="70%" stopColor="#eef0f6" />
            <stop offset="100%" stopColor="#5c6070" />
          </linearGradient>
        </defs>

        <circle cx="260" cy="168" r="150" fill="url(#core-glow)" />

        <g transform="translate(260 168)">
          <ellipse rx="196" ry="72" fill="none" stroke="url(#ring)" strokeWidth="1" transform="rotate(-18)" />
          <ellipse rx="168" ry="60" fill="none" stroke="var(--color-line-strong)" strokeWidth="1" transform="rotate(24)" />
          <ellipse rx="214" ry="86" fill="none" stroke="var(--color-line-strong)" strokeWidth="0.8" transform="rotate(8)" />

          <circle r="86" fill="url(#glass)" stroke="var(--color-line-strong)" strokeWidth="1" />
          <circle r="86" fill="none" stroke="#8b5cf6" strokeOpacity="0.32" strokeWidth="1" />
          <circle r="88" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.8" />

          <polygon
            points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"
            fill="url(#chrome)"
            stroke="#f4f5fa"
            strokeOpacity="0.5"
            strokeWidth="0.7"
          />
          <circle r="8" fill="#c4b5fd" />
          <circle r="8" fill="none" stroke="#e9e6ff" strokeWidth="1" strokeOpacity="0.6" />

          <circle cx="196" cy="-38" r="4.5" fill="#dfe2ea" />
          <circle cx="-168" cy="42" r="3.4" fill="#b9bdcb" />
          <circle cx="122" cy="74" r="2.6" fill="#9aa0b0" />
        </g>

        <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="9.5" letterSpacing="1.4">
          <text x="20" y="332" fill="var(--color-faint)">
            GITHUB
          </text>
          <text x="148" y="332" fill="var(--color-faint)">
            JENKINS
          </text>
          <text x="278" y="332" fill="var(--color-faint)">
            DOCKER
          </text>
          <text x="410" y="332" fill="var(--color-accent)">
            AWS
          </text>
          <line x1="20" y1="318" x2="146" y2="318" stroke="var(--color-line)" />
          <line x1="148" y1="318" x2="274" y2="318" stroke="var(--color-line)" />
          <line x1="278" y1="318" x2="396" y2="318" stroke="var(--color-line)" />
          <line x1="410" y1="318" x2="500" y2="318" stroke="var(--color-line-strong)" />
        </g>
      </svg>
    </div>
  )
}
