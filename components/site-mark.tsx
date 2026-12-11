// Brand mark: an Erlenmeyer flask with an orbit around it and a lime sample inside. Decorative only; replaces
// the number box the agency sites used to share.
export function SiteMark({ className = '' }: Readonly<{ className?: string }>) {
  return (
    <span className={`site-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <path className="mk-liquid" d="M14.5 34 L33.5 34 L38 42 H10 Z" />
        <path className="mk-flask" d="M19 5 H29 M20.5 5 V17 L9 42 H39 L27.5 17 V5" />
        <ellipse className="mk-orbit" cx="24" cy="27" rx="22" ry="8" transform="rotate(-18 24 27)" />
        <circle className="mk-electron" cx="44" cy="20" r="3" />
      </svg>
    </span>
  );
}
