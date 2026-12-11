// Hero artifact (Fig. 1): a notebook sketch — an orbit model, a flask with a sample, a hexagon chain, and a plot
// of points with error bars where the fitted curve turns dashed into an "unknown" band. TECH → IP → MARKET is
// written along the arrows. Decorative only: no data, measurement or result is shown.
export function LabSketch() {
  const pts = [[60, 214], [92, 206], [124, 188], [156, 160], [188, 128], [220, 112]];
  return (
    <div className="artifact artifact-labnote ls-art" aria-hidden="true">
      <svg viewBox="0 0 480 360" focusable="false">
        {/* orbit model */}
        <g transform="translate(96 82)">
          <ellipse rx="70" ry="24" className="ls-orbit" transform="rotate(25)" />
          <ellipse rx="70" ry="24" className="ls-orbit" transform="rotate(-25)" />
          <ellipse rx="70" ry="24" className="ls-orbit" transform="rotate(90)" />
          <circle r="9" className="ls-nucleus" />
          <circle cx="52" cy="38" r="5" className="ls-electron" /><circle cx="-60" cy="12" r="5" className="ls-electron" /><circle cx="6" cy="-68" r="5" className="ls-electron" />
        </g>
        <text x="96" y="176" textAnchor="middle" className="ls-hand">TECH</text>

        {/* hexagon chain */}
        <g transform="translate(234 52)" className="ls-mol">
          <path d="M0 -18 L16 -9 L16 9 L0 18 L-16 9 L-16 -9 Z" />
          <path d="M32 0 L48 -9 L64 0 L64 18 L48 27 L32 18 Z" transform="translate(0 -9)" />
          <line x1="16" y1="-9" x2="32" y2="-9" /><line x1="64" y1="9" x2="82" y2="0" /><circle cx="86" cy="-2" r="4" className="ls-electron" />
          <circle cx="-22" cy="13" r="4" className="ls-atom" />
        </g>
        <path d="M172 130 C 210 110 220 90 228 78" className="ls-arrow" /><path d="M222 86 l7 -9 2 11" className="ls-arrow" />
        <text x="196" y="132" className="ls-hand">IP</text>

        {/* flask */}
        <g transform="translate(400 70)">
          <path d="M-34 74 L34 74 L46 96 H-46 Z" className="ls-liquid" />
          <path d="M-14 -12 H14 M-10 -12 V28 L-48 96 H48 L10 28 V-12" className="ls-ink" />
          <circle cx="-8" cy="62" r="4" className="ls-bubble" /><circle cx="10" cy="50" r="3" className="ls-bubble" /><circle cx="2" cy="36" r="2.5" className="ls-bubble" />
          <line x1="-30" y1="60" x2="-20" y2="60" className="ls-tick" /><line x1="-24" y1="46" x2="-16" y2="46" className="ls-tick" />
        </g>

        {/* plot */}
        <g transform="translate(0 100)">
          <line x1="40" y1="236" x2="460" y2="236" className="ls-ink" /><line x1="40" y1="236" x2="40" y2="90" className="ls-ink" />
          <path d="M36 98 l4 -8 4 8 M452 232 l8 4 -8 4" className="ls-ink" />
          <rect x="250" y="96" width="200" height="136" className="ls-unknown" />
          <text x="350" y="122" textAnchor="middle" className="ls-hand ls-hand-muted">unknowns</text>
          <path d="M50 220 C 120 216 150 170 200 132 S 240 108 250 106" className="ls-fit" />
          <path d="M250 106 C 300 100 360 120 450 104" className="ls-fit ls-fit-dash" />
          <path d="M250 106 C 300 96 360 92 450 80" className="ls-fit ls-fit-dash ls-fit-faint" />
          {pts.map(([x, y]) => <g key={x} transform="translate(0 -100)"><line x1={x} y1={y + 100 - 12} x2={x} y2={y + 100 + 12} className="ls-err" /><line x1={x - 5} y1={y + 88} x2={x + 5} y2={y + 88} className="ls-err" /><line x1={x - 5} y1={y + 112} x2={x + 5} y2={y + 112} className="ls-err" /><circle cx={x} cy={y + 100} r="4.5" className="ls-pt" /></g>)}
          <text x="452" y="254" textAnchor="end" className="ls-hand">MARKET →</text>
        </g>
      </svg>
    </div>
  );
}
