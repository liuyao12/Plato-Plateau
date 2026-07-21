"use client";

import { useRef, useState } from "react";

type PatternId =
  | "triangle"
  | "square"
  | "hex"
  | "cairo"
  | "brick"
  | "star"
  | "rosette"
  | "soft-square"
  | "soft-hex";

type TilingPoint = {
  id: PatternId;
  short: string;
  title: string;
  family: "convex" | "nonconvex" | "soft";
  n: number;
  v: number;
  ns: number;
  vs: number;
  description: string;
  note: string;
  softness: number;
};

const POINTS: TilingPoint[] = [
  {
    id: "triangle",
    short: "3³³³³³",
    title: "Triangular tiling",
    family: "convex",
    n: 6,
    v: 3,
    ns: 6,
    vs: 3,
    description: "Six triangular cells meet at every node; every cell has three corners.",
    note: "One vertex of the convex-mosaic domain.",
    softness: 0,
  },
  {
    id: "square",
    short: "4⁴",
    title: "Square grid",
    family: "convex",
    n: 4,
    v: 4,
    ns: 4,
    vs: 4,
    description: "Four cells meet at each node and four nodes bound each cell.",
    note: "Plato’s cube appears here in section: the balanced midpoint of the familiar trio.",
    softness: 0,
  },
  {
    id: "hex",
    short: "6³",
    title: "Hexagonal honeycomb",
    family: "convex",
    n: 3,
    v: 6,
    ns: 3,
    vs: 6,
    description: "Three cells meet at every node; each cell carries six sharp corners.",
    note: "The peak of the convex-mosaic domain and the address of planar Voronoi averages.",
    softness: 0,
  },
  {
    id: "cairo",
    short: "C5",
    title: "Cairo pentagonal tiling",
    family: "convex",
    n: 10 / 3,
    v: 5,
    ns: 10 / 3,
    vs: 5,
    description: "A pentagonal mosaic with a mixed population of three- and four-way nodes.",
    note: "Averages, rather than a single cell, locate heterogeneous tilings on the chart.",
    softness: 0.08,
  },
  {
    id: "brick",
    short: "T",
    title: "Brick / T-junction tiling",
    family: "convex",
    n: 3,
    v: 6,
    ns: 2,
    vs: 4,
    description: "Combinatorially hexagonal, but two boundary meetings are smooth rather than corners.",
    note: "The irregular convex boundary: local T-junctions reduce the corner counts.",
    softness: 0.28,
  },
  {
    id: "star",
    short: "N8",
    title: "Concave eight-corner family",
    family: "nonconvex",
    n: 2.5,
    v: 8,
    ns: 2,
    vs: 8,
    description: "Deeply indented cells can carry many corners while only two sharp sectors meet on average at a node.",
    note: "This address lies outside the convex-mosaic domain but remains a valid general tiling pattern.",
    softness: 0.12,
  },
  {
    id: "rosette",
    short: "N5",
    title: "Non-convex interlock",
    family: "nonconvex",
    n: 4.4,
    v: 4.8,
    ns: 4.4,
    vs: 4.8,
    description: "Interlocking concave cells reach combinations of node and corner averages excluded by convexity.",
    note: "The chart records averages, so a region represents whole families rather than a single prototile.",
    softness: 0.18,
  },
  {
    id: "soft-square",
    short: "S4",
    title: "Softened square family",
    family: "soft",
    n: 4,
    v: 4,
    ns: 2,
    vs: 2,
    description: "The four-node square combinatorics can be bent until only two sharp corners remain.",
    note: "In two dimensions, two is the proven lower bound for a normal periodic cell.",
    softness: 0.86,
  },
  {
    id: "soft-hex",
    short: "S6",
    title: "Soft hexagonal family",
    family: "soft",
    n: 3,
    v: 6,
    ns: 1,
    vs: 2,
    description: "A six-node cell becomes a two-corner, lens-like cell without changing adjacency.",
    note: "A soft cell is a geometric minimum, not a new combinatorial tiling type.",
    softness: 1,
  },
];

const SOURCE_LINKS = [
  {
    tag: "The lecture",
    title: "From Plato to Plateau: Natural Tilings and Soft Cells",
    meta: "Alain Goriely · LMS–IMA Crighton Lecture · 2026",
    href: "https://www.lms.ac.uk/events/lms-ima-crighton-award-lecture-2026",
  },
  {
    tag: "The foundation",
    title: "Plato’s cube and the natural geometry of fragmentation",
    meta: "Domokos et al. · PNAS · 2020",
    href: "https://www.pnas.org/doi/10.1073/pnas.2001037117",
  },
  {
    tag: "The chart",
    title: "A two-vertex theorem for normal tilings",
    meta: "Domokos, Horváth & Regős · Aequationes Mathematicae · 2023",
    href: "https://link.springer.com/article/10.1007/s00010-022-00888-0",
  },
  {
    tag: "The dynamics",
    title: "A discrete time evolution model for fracture networks",
    meta: "Domokos, Jerolmack, Kun & Török · CEJOR · 2023",
    href: "https://link.springer.com/article/10.1007/s10100-022-00838-w",
  },
];

const fmt = (value: number) =>
  Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0$/, "");

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function RegionMap() {
  return (
    <>
      <rect className="region-general" x="54" y="46" width="632" height="337" rx="14" />
      <path className="region-convex" d="M136.7 297.4 L219.4 211.7 C250 273, 327 332, 467.5 340.3 L219.4 340.3 C184 340.3, 156 322, 136.7 297.4 Z" />
      <path className="region-convex-edge" d="M136.7 297.4 L219.4 211.7 C250 273, 327 332, 467.5 340.3 L219.4 340.3 C184 340.3, 156 322, 136.7 297.4 Z" />
      <rect className="region-soft" x="54" y="374" width="632" height="18" rx="9" />
      <line className="soft-frontier" x1="54" y1="383.1" x2="686" y2="383.1" />
    </>
  );
}

function TilingChart({
  region,
  active,
  onPreview,
  onSelect,
}: {
  region: "all" | "convex" | "nonconvex" | "soft";
  active: PatternId;
  onPreview: (id: PatternId | null) => void;
  onSelect: (id: PatternId) => void;
}) {
  const xOf = (n: number) => 54 + ((n - 1) / 7.4) * 612;
  const yOf = (v: number) => 426 - ((v - 1) / 8.4) * 360;

  return (
    <div className="chart-shell">
      <svg className="chart" viewBox="0 0 720 470" role="img" aria-labelledby="chart-title chart-desc">
        <title id="chart-title">Interactive symbolic plane of planar tilings</title>
        <desc id="chart-desc">
          Average cells at a node on the horizontal axis and average nodes or sharp corners per cell on the vertical axis.
        </desc>
        <rect className="chart-bg" x="0" y="0" width="720" height="470" rx="18" />
        {[1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
          <g key={`grid-${tick}`}>
            <line className="grid-line" x1={xOf(tick)} x2={xOf(tick)} y1="46" y2="426" />
            <line className="grid-line" x1="54" x2="686" y1={yOf(tick)} y2={yOf(tick)} />
            <text className="tick-label" x={xOf(tick)} y="450" textAnchor="middle">{tick}</text>
            <text className="tick-label" x="37" y={yOf(tick) + 4} textAnchor="end">{tick}</text>
          </g>
        ))}
        <line className="axis-line" x1="54" x2="686" y1="426" y2="426" />
        <line className="axis-line" x1="54" x2="54" y1="46" y2="426" />
        <RegionMap />
        <text className="region-label general-label" x="500" y="94">REGION II · NON-CONVEX / GENERAL</text>
        <text className="region-label convex-label" x="272" y="316">REGION I · CONVEX MOSAICS</text>
        <text className="region-label soft-label" x="500" y="371">REGION III · SOFT FRONTIER</text>
        {POINTS.filter((point) => region === "all" || point.family === region).map((point) => {
          const n = point.ns;
          const v = point.vs;
          const selected = point.id === active;
          return (
            <g
              key={point.id}
              className={`chart-point ${point.family} ${selected ? "selected" : ""}`}
              transform={`translate(${xOf(n)}, ${yOf(v)})`}
              role="button"
              tabIndex={0}
              aria-label={`${point.title}: ${fmt(n)}, ${fmt(v)}`}
              onMouseEnter={() => onPreview(point.id)}
              onMouseLeave={() => onPreview(null)}
              onFocus={() => onPreview(point.id)}
              onBlur={() => onPreview(null)}
              onClick={() => onSelect(point.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") onSelect(point.id);
              }}
            >
              <circle className="point-halo" r={selected ? 18 : 14} />
              <circle className="point-core" r={selected ? 8 : 6} />
              <text className="point-label" x="12" y="-11">{point.short}</text>
            </g>
          );
        })}
        <text className="axis-title" x="677" y="462" textAnchor="end">n* · sharp cell sectors at a node</text>
        <text className="axis-title axis-y" transform="translate(16 60) rotate(-90)" textAnchor="end">v* · sharp corners per cell</text>
      </svg>
      <div className="chart-legend" aria-hidden="true">
        <span><i className="dot convex" /> convex</span>
        <span><i className="dot nonconvex" /> non-convex</span>
        <span><i className="dot soft" /> soft frontier</span>
      </div>
    </div>
  );
}

function Polygon({
  sides,
  cx,
  cy,
  radius,
  rotate = 0,
  className = "tile-line",
}: {
  sides: number;
  cx: number;
  cy: number;
  radius: number;
  rotate?: number;
  className?: string;
}) {
  const points = Array.from({ length: sides }, (_, i) => {
    const angle = rotate + (Math.PI * 2 * i) / sides;
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
  }).join(" ");
  return <polygon className={className} points={points} />;
}

function PatternLayer({ id, softness }: { id: PatternId; softness: number }) {
  if (id === "triangle") {
    return (
      <>
        {Array.from({ length: 11 }, (_, i) => <line key={`a${i}`} className="tile-line" x1={i * 56 - 40} y1="-80" x2={i * 56 - 40} y2="560" />)}
        {Array.from({ length: 14 }, (_, i) => <line key={`b${i}`} className="tile-line" x1="-120" y1={i * 48 - 90} x2="760" y2={i * 48 - 90} transform="rotate(60 320 240)" />)}
        {Array.from({ length: 14 }, (_, i) => <line key={`c${i}`} className="tile-line" x1="-120" y1={i * 48 - 90} x2="760" y2={i * 48 - 90} transform="rotate(-60 320 240)" />)}
        <Polygon sides={3} cx={320} cy={238} radius={58} rotate={-Math.PI / 2} className="tile-highlight" />
      </>
    );
  }

  if (id === "hex") {
    const cells = [];
    const r = 45;
    for (let row = -1; row < 7; row++) {
      for (let col = -1; col < 8; col++) {
        cells.push({ cx: col * r * 1.5 + 8, cy: row * Math.sqrt(3) * r + (col % 2 ? 39 : 0) });
      }
    }
    return <>{cells.map((c, i) => <Polygon key={i} sides={6} cx={c.cx} cy={c.cy} radius={r} className={Math.abs(c.cx - 320) < 20 && Math.abs(c.cy - 240) < 45 ? "tile-highlight" : "tile-line"} />)}</>;
  }

  if (id === "cairo") {
    const cells = [];
    for (let y = -40; y < 560; y += 92) {
      for (let x = -30; x < 720; x += 92) {
        cells.push({ x, y });
      }
    }
    return (
      <>{cells.map(({ x, y }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <polygon className={x === 246 && y === 236 ? "tile-highlight" : "tile-line"} points="46,0 86,28 70,78 22,78 6,28" />
          <polygon className="tile-line" points="46,0 86,-28 70,-78 22,-78 6,-28" />
        </g>
      ))}</>
    );
  }

  if (id === "star") {
    const stars = [];
    for (let row = -1; row < 6; row++) {
      for (let col = -1; col < 8; col++) {
        const cx = col * 92 + (row % 2 ? 46 : 0);
        const cy = row * 86 + 22;
        const points = Array.from({ length: 16 }, (_, i) => {
          const angle = -Math.PI / 2 + (Math.PI * i) / 8;
          const radius = i % 2 ? 24 + softness * 8 : 48;
          return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
        }).join(" ");
        stars.push(<polygon key={`${row}-${col}`} className={Math.abs(cx - 320) < 28 && Math.abs(cy - 240) < 45 ? "tile-highlight" : "tile-line"} points={points} />);
      }
    }
    return <>{stars}</>;
  }

  if (id === "rosette") {
    const rosettes = [];
    for (let row = -1; row < 7; row++) {
      for (let col = -1; col < 9; col++) {
        const cx = col * 78 + (row % 2 ? 39 : 0) - 12;
        const cy = row * 72 - 6;
        const points = Array.from({ length: 12 }, (_, i) => {
          const angle = (Math.PI * 2 * i) / 12;
          const radius = i % 3 === 1 ? 23 + softness * 12 : 42;
          return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`;
        }).join(" ");
        rosettes.push(<polygon key={`${row}-${col}`} className={Math.abs(cx - 320) < 30 && Math.abs(cy - 240) < 40 ? "tile-highlight" : "tile-line"} points={points} />);
      }
    }
    return <>{rosettes}</>;
  }

  if (id === "brick") {
    return (
      <>
        {Array.from({ length: 8 }, (_, row) => {
          const y = row * 66 - 10;
          const offset = row % 2 ? 70 : 0;
          return (
            <g key={row}>
              <line className="tile-line" x1="-80" y1={y} x2="720" y2={y} />
              {Array.from({ length: 7 }, (_, col) => <line key={col} className="tile-line" x1={col * 140 + offset - 70} y1={y} x2={col * 140 + offset - 70} y2={y + 66} />)}
            </g>
          );
        })}
        <rect className="tile-highlight" x="250" y="188" width="140" height="66" rx={softness * 13} />
      </>
    );
  }

  if (id === "soft-hex") {
    const rows = Array.from({ length: 9 }, (_, row) => row);
    return (
      <>
        {rows.map((row) => {
          const y = row * 58 - 30;
          const amp = 20 + softness * 22;
          return <path key={row} className="tile-line" d={`M-80 ${y} C 20 ${y - amp}, 80 ${y + amp}, 160 ${y} S 300 ${y + amp}, 400 ${y} S 540 ${y - amp}, 720 ${y}`} />;
        })}
        {Array.from({ length: 8 }, (_, col) => {
          const x = col * 100 - 30;
          return <path key={col} className="tile-line faint-line" d={`M${x} -80 C ${x + 42} 70, ${x - 42} 170, ${x} 260 S ${x + 42} 420, ${x} 560`} />;
        })}
        <path className="tile-highlight" d="M220 242 C 260 178, 378 177, 420 242 C 378 307, 260 306, 220 242 Z" />
      </>
    );
  }

  const organic = id === "soft-square";
  const amp = organic ? 10 + softness * 22 : softness * 12;
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => {
        const x = i * 82 - 10;
        return <path key={`v${i}`} className="tile-line" d={`M${x} -50 C ${x + amp} 60, ${x - amp} 150, ${x} 240 S ${x + amp} 390, ${x} 540`} />;
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const y = i * 72 - 12;
        return <path key={`h${i}`} className="tile-line" d={`M-50 ${y} C 80 ${y + amp}, 180 ${y - amp}, 320 ${y} S 520 ${y + amp}, 720 ${y}`} />;
      })}
      {organic ? (
        <path className="tile-highlight" d={`M238 168 C ${270 - amp} 190, ${260 + amp} 222, 238 240 C ${270 - amp} 266, ${350 + amp} 262, 402 240 C ${375 + amp} 211, ${378 - amp} 188, 402 168 C ${352 + amp} 144, ${278 - amp} 146, 238 168 Z`} />
      ) : (
        <rect className="tile-highlight" x="238" y="168" width="164" height="144" rx={softness * 24} />
      )}
    </>
  );
}

function TilingViewer({ point }: { point: TilingPoint }) {
  const [softness, setSoftness] = useState(point.softness);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const resetFor = (value: TilingPoint) => {
    setSoftness(value.softness);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="viewer-card">
      <div className="viewer-topbar">
        <div>
          <span className={`family-pill ${point.family}`}>{point.family}</span>
          <h3>{point.title}</h3>
        </div>
        <div className="viewer-actions" aria-label="Viewer controls">
          <button onClick={() => setZoom((z) => Math.max(0.65, z - 0.15))} aria-label="Zoom out">−</button>
          <span>{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(2.2, z + 0.15))} aria-label="Zoom in">+</button>
          <button className="reset-button" onClick={() => resetFor(point)}>Reset</button>
        </div>
      </div>
      <div
        className="viewer-canvas"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y };
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          setPan({ x: drag.current.px + event.clientX - drag.current.x, y: drag.current.py + event.clientY - drag.current.y });
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onWheel={(event) => {
          event.preventDefault();
          setZoom((z) => Math.min(2.2, Math.max(0.65, z - event.deltaY * 0.001)));
        }}
      >
        <svg viewBox="0 0 640 480" aria-label={`Interactive ${point.title} pattern`}>
          <g transform={`translate(${pan.x} ${pan.y}) translate(320 240) scale(${zoom}) translate(-320 -240)`}>
            <PatternLayer id={point.id} softness={softness} />
          </g>
        </svg>
        <span className="drag-hint">drag to pan · scroll to zoom</span>
      </div>
      <div className="viewer-controls">
        <label htmlFor="softness">Shape variation</label>
        <input id="softness" type="range" min="0" max="1" step="0.01" value={softness} onChange={(event) => setSoftness(Number(event.target.value))} />
        <output>{Math.round(softness * 100)}%</output>
      </div>
      <div className="viewer-copy">
        <p>{point.description}</p>
        <div className="coordinate-pair">
          <span><small>combinatorial</small> ({fmt(point.n)}, {fmt(point.v)})</span>
          <span className="arrow">→</span>
          <span><small>sharp-corner</small> ({fmt(point.ns)}, {fmt(point.vs)})</span>
        </div>
        <p className="point-note">{point.note}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [regionFilter, setRegionFilter] = useState<"all" | "convex" | "nonconvex" | "soft">("all");
  const [selected, setSelected] = useState<PatternId>("square");
  const [preview, setPreview] = useState<PatternId | null>(null);
  const activeId = preview ?? selected;
  const activePoint = POINTS.find((point) => point.id === activeId) ?? POINTS[0];

  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="From Plato to Plateau home">
          <span className="brand-mark">P·P</span>
          <span>From Plato to Plateau</span>
        </a>
        <div className="nav-links">
          <a href="#atlas">Atlas</a>
          <a href="#ideas">Key ideas</a>
          <a href="#sources">Sources</a>
        </div>
        <a className="nav-cta" href="#atlas">Open the atlas <span>↓</span></a>
      </nav>

      <header className="hero" id="top">
        <div className="hero-kicker"><span>Interactive field guide</span><span>The metric symbolic plane · 2D</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">A map of how space divides</p>
            <h1>Every tiling<br />has an <em>address.</em></h1>
            <p className="hero-deck">Two averages organize a vast landscape of planar tilings. Convex mosaics form a bounded island, non-convex tilings range through a wider sea, and soft cells mark one special frontier.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#atlas">Explore the symbolic plane <span>↘</span></a>
              <a className="text-link" href="#ideas">Start with the key ideas <span>→</span></a>
            </div>
          </div>
          <div className="hero-pattern" aria-hidden="true">
            <svg viewBox="0 0 600 600">
              <PatternLayer id="square" softness={0} />
            </svg>
            <div className="hero-caption"><span>(4, 4)</span><span>the square-grid address</span></div>
          </div>
        </div>
        <div className="hero-facts">
          <div><strong>n*</strong><span>sharp cell sectors at an average node</span></div>
          <div><strong>v*</strong><span>sharp corners around an average cell</span></div>
          <div><strong>3</strong><span>regions to use as a visual field guide</span></div>
        </div>
      </header>

      <section className="atlas-section" id="atlas">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 · The atlas</p>
            <h2>Three regions.<br />One symbolic plane.</h2>
          </div>
          <p>Use the region filters to read the map. Hover over a key point to preview its tiling; click to keep it in the viewer, then pan, zoom, and vary its shape.</p>
        </div>

        <div className="atlas-tabs" role="tablist" aria-label="Filter tiling regions">
          {([
            ["all", "All regions", "the whole field"],
            ["convex", "Convex", "bounded island"],
            ["nonconvex", "Non-convex", "wider sea"],
            ["soft", "Soft", "lower frontier"],
          ] as const).map(([id, label, note], index) => (
            <button key={id} className={regionFilter === id ? "active" : ""} onClick={() => { setRegionFilter(id); setPreview(null); }} role="tab" aria-selected={regionFilter === id}>
              <span>0{index + 1}</span> {label} <small>{note}</small>
            </button>
          ))}
        </div>

        <div className="atlas-grid">
          <div>
            <TilingChart region={regionFilter} active={activeId} onPreview={setPreview} onSelect={setSelected} />
            <div className="chart-explainer">
              <span>The metric symbolic plane</span>
              <p>The bounded island is the domain of convex mosaics. Concave and more general tilings can occupy the wider field. Soft cells sit on the two-corner shoreline—not at the center of the story.</p>
            </div>
          </div>
          <TilingViewer key={activePoint.id} point={activePoint} />
        </div>
      </section>

      <section className="ideas-section" id="ideas">
        <div className="section-heading light">
          <div><p className="eyebrow">02 · The key ideas</p><h2>How to read<br />the map.</h2></div>
          <p>Start with an address, then ask what geometry is allowed there. The three colors are a guide to broad families, not three rigid taxonomic boxes.</p>
        </div>
        <div className="ideas-list">
          <article>
            <span className="idea-number">I</span>
            <div><p className="idea-kicker">Coordinates</p><h3>A mosaic gets an address.</h3><p>Average the sharp cell sectors at a node, n*, and the sharp corners around a cell, v*. Many visually different tilings can share the same address.</p></div>
            <div className="idea-formula">(n*, v*)</div>
          </article>
          <article>
            <span className="idea-number">II</span>
            <div><p className="idea-kicker">Region I · the island</p><h3>Convexity picks out a bounded domain.</h3><p>Convex normal mosaics are confined to the central “home plate.” Triangles, squares, hexagons, and mixed convex mosaics provide memorable landmarks.</p></div>
            <div className="mini-axis"><i /><b /><i /></div>
          </article>
          <article>
            <span className="idea-number">III</span>
            <div><p className="idea-kicker">Region II · the sea</p><h3>Non-convex cells escape the island.</h3><p>Concavities and interlocking shapes permit coordinate pairs excluded by convexity. The surrounding field is therefore much larger than the familiar Platonic corridor.</p></div>
            <div className="bend-demo"><span /><span /><span /></div>
          </article>
          <article>
            <span className="idea-number">IV</span>
            <div><p className="idea-kicker">Region III · the shoreline</p><h3>Soft cells mark one limiting case.</h3><p>Smoothing can preserve adjacency while reducing sharp corners. For normal periodic planar cells, v* = 2 is the lower frontier—important, but only one edge of the larger atlas.</p></div>
            <div className="soft-symbol">2<span>corners in 2D</span></div>
          </article>
        </div>
        <aside className="nuance-card">
          <span>About those “regions”</span>
          <p>Yes: the useful visual reading is a bounded convex domain, a broader non-convex/general domain, and the soft-cell frontier. The caveat is that an address alone does not prove a cell is convex—different families can overlap at the same averages—so the diagram is a map of possibilities, not a perfect classifier.</p>
        </aside>
      </section>

      <section className="sources-section" id="sources">
        <div className="section-heading">
          <div><p className="eyebrow">03 · Go deeper</p><h2>Primary threads<br />of the story.</h2></div>
          <p>This atlas is an interpretive companion, not a substitute for the mathematics. The chart and claims are grounded in the open research below.</p>
        </div>
        <div className="source-list">
          {SOURCE_LINKS.map((source, index) => (
            <a href={source.href} target="_blank" rel="noreferrer" key={source.title}>
              <span className="source-index">0{index + 1}</span>
              <span className="source-tag">{source.tag}</span>
              <span className="source-main"><strong>{source.title}</strong><small>{source.meta}</small></span>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </section>

      <footer>
        <div><span className="brand-mark">P·P</span><strong>From Plato to Plateau</strong></div>
        <p>An independent, non-commercial visual companion to the work of Gábor Domokos, Alain Goriely, Ákos G. Horváth, and Krisztina Regős.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
