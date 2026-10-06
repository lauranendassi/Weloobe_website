// Motif de fond « réseau de PME » : grille de points, quelques nœuds reliés. Purement décoratif.

const COLS = 28;
const ROWS = 9;
const GAP = 44;

// Pseudo-aléatoire déterministe pour un rendu identique serveur / client.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const nodes = Array.from({ length: 18 }, (_, i) => ({
  x: Math.floor(rand(i + 1) * COLS) * GAP + GAP / 2,
  y: Math.floor(rand(i + 101) * ROWS) * GAP + GAP / 2,
}));

const links = nodes.slice(1).map((n, i) => ({ from: nodes[i], to: n })).filter((_, i) => i % 3 !== 2);

export function CityPattern({ className = "" }: { className?: string }) {
  const width = COLS * GAP;
  const height = ROWS * GAP;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="city-dots" width={GAP} height={GAP} patternUnits="userSpaceOnUse">
          <circle cx={GAP / 2} cy={GAP / 2} r="1.3" fill="#F3F1EC" opacity="0.16" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="url(#city-dots)" />
      <g stroke="#D4A84B" strokeOpacity="0.22" strokeWidth="1">
        {links.map((l, i) => (
          <line key={i} x1={l.from.x} y1={l.from.y} x2={l.to.x} y2={l.to.y} />
        ))}
      </g>
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i % 4 === 0 ? 4 : 2.6} fill="#D4A84B" opacity={i % 4 === 0 ? 0.4 : 0.25} />
      ))}
    </svg>
  );
}
