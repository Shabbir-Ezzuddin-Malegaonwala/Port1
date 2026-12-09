// Hand-written, monochrome, abstract marks for the stack marquee. None of
// these reproduce a vendor's actual trademarked logo; each pairs with its
// name label in LogoMarquee, so the glyph only has to be a generic hint.

type Props = { className?: string };

const frame = (
  <rect
    x="2"
    y="2"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="1.2"
  />
);

export function NextIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <text
        x="14"
        y="18.5"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="9"
        fill="currentColor"
      >
        N
      </text>
    </svg>
  );
}

export function TypeScriptIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <text
        x="14"
        y="18"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="8"
        fill="currentColor"
      >
        TS
      </text>
    </svg>
  );
}

export function PythonIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <text
        x="14"
        y="18"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="8"
        fill="currentColor"
      >
        PY
      </text>
    </svg>
  );
}

export function FastApiIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <path
        d="M15 7 8 16h5l-1.5 6 8-9h-5l1.5-6Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PostgresIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <ellipse
        cx="14"
        cy="9"
        rx="7"
        ry="2.6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M7 9v9c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V9"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M7 14.5c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function DockerIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <rect
        x="7"
        y="15"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="13"
        y="15"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="13"
        y="9"
        width="5"
        height="5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6 20h16"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AwsIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <text
        x="14"
        y="17.5"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="6.5"
        fill="currentColor"
      >
        AWS
      </text>
    </svg>
  );
}

export function LangChainIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <ellipse
        cx="11"
        cy="14"
        rx="4.6"
        ry="3"
        transform="rotate(45 11 14)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <ellipse
        cx="17"
        cy="14"
        rx="4.6"
        ry="3"
        transform="rotate(45 17 14)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function ClaudeIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden className={className}>
      {frame}
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <line x1="14" y1="6" x2="14" y2="22" />
        <line x1="7" y1="9.5" x2="21" y2="18.5" />
        <line x1="7" y1="18.5" x2="21" y2="9.5" />
      </g>
    </svg>
  );
}
