"use client";

import { useMemo, useRef, useState } from "react";

type PatternId =
  | "triangle"
  | "square"
  | "hex"
  | "cairo"
  | "brick"
  | "soft-square"
  | "soft-hex";

type TilingPoint = {
  id: PatternId;
  short: string;
  title: string;
  family: "classical" | "transition" | "soft";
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
    family: "classical",
    n: 6,
    v: 3,
    ns: 6,
    vs: 3,
    description: "Six triangular cells meet at every node; every cell has three corners.",
    note: "One endpoint of the convex, edge-to-edge window.",
    softness: 0,
  },
  {
    id: "square",
    short: "4⁴",
    title: "Square grid",
    family: "classical",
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
    family: "classical",
    n: 3,
    v: 6,
    ns: 3,
    vs: 6,
    description: "Three cells meet at every node; each cell carries six sharp corners.",
    note: "The other endpoint of the convex, edge-to-edge window.",
    softness: 0,
  },
  {
    id: "cairo",
    short: "C5",
    title: "Cairo pentagonal tiling",
    family: "classical",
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
    family: "transition",
    n: 3,
    v: 6,
    ns: 2,
    vs: 4,
    description: "Combinatorially hexagonal, but two boundary meetings are smooth rather than corners.",
    note: "Same topological address as the honeycomb; a different geometric address.",
    softness: 0.28,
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
    tag: "The discovery",
    title: "Soft cells and the geometry of seashells",
    meta: "Domokos, Goriely, Horváth & Regős · PNAS Nexus · 2024",
    href: "https://academic.oup.com/pnasnexus/article/3/9/pgae311/7754698",
  },
  {
    tag: "The chart",
    title: "A two-vertex theorem for normal tilings",
    meta: "Domokos, Horváth & Regős · Aequationes Mathematicae · 2023",
    href: "https://link.springer.com/article/10.1007/s00010-022-00888-0",
  },
  {
    tag: "The next step",
    title: "Soft cells, Kelvin’s foam and the minimal surfaces of Schwarz",
    meta: "Domokos, Goriely, Horváth & Regős · Proc. R. Soc. A · 2026",
    href: "https://royalsocietypublishing.org/doi/10.1098/rspa.2025.0322",
  },
];

const fmt = (value: number) =>
  Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0$/, "");

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function EulerCurve({ geometric }: { geometric: boolean }) {
  const path = useMemo(() => {
    const samples: string[] = [];
    for (let n = 2.52; n <= 8.2; n += 0.06) {
      const v = (2 * n) / (n - 2);
      const x = 54 + ((n - 1) / 7.4) * 612;
      const y = 426 - ((v - 1) / 8.4) * 360;
      if (y > 42 && y < 440) samples.push(`${samples.length ? "L" : "M"}${x},${y}`);
    }
    return samples.join(" ");
  }, []);

  return (
    <>
      {!geometric && <path className="curve curve-full" d={path} />}
      {!geometric && (
        <path
          className="curve curve-convex"
          d="M219.4,211.7 C248,285 309,328 465.7,340.3"
        />
      )}
      {geometric && (
        <>
          <line className="soft-frontier" x1="54" y1="383.1" x2="686" y2="383.1" />
          <line className="family-ray" x1="54" y1="426" x2="465.7" y2="340.3" />
          <line className="family-ray" x1="54" y1="426" x2="301.9" y2="297.4" />
          <line className="family-ray" x1="54" y1="426" x2="219.4" y2="211.7" />
        </>
      )}
    </>
  );
}

function TilingChart({
  mode,
  active,
  onPreview,
  onSelect,
}: {
  mode: "combinatorial" | "geometric";
  active: PatternId;
  onPreview: (id: PatternId | null) => void;
  onSelect: (id: PatternId) => void;
}) {
  const geometric = mode === "geometric";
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
        <EulerCurve geometric={geometric} />
        {!geometric && (
          <>
            <text className="region-label convex-label" x="344" y="262">convex-admissible window</text>
            <text className="region-label extended-label" x="545" y="374">extended / degenerate families</text>
          </>
        )}
        {geometric && (
          <>
            <text className="region-label" x="535" y="372">soft-cell frontier · v* = 2</text>
            <text className="region-label faint" x="385" y="182">same adjacency, fewer sharp corners</text>
          </>
        )}
        {POINTS.filter((point) => geometric || point.family === "classical").map((point) => {
          const n = geometric ? point.ns : point.n;
          const v = geometric ? point.vs : point.v;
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
        <text className="axis-title" x="677" y="462" textAnchor="end">{geometric ? "n* · sharp cell sectors at a node" : "n̄ · cells meeting at a node"}</text>
        <text className="axis-title axis-y" transform="translate(16 60) rotate(-90)" textAnchor="end">{geometric ? "v* · sharp corners per cell" : "v̄ · nodes around a cell"}</text>
      </svg>
      <div className="chart-legend" aria-hidden="true">
        <span><i className="dot classical" /> classical</span>
        {geometric && <span><i className="dot transition" /> smooth junctions</span>}
        {geometric && <span><i className="dot soft" /> soft frontier</span>}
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
        <label htmlFor="softness">Edge bending</label>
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
  const [mode, setMode] = useState<"combinatorial" | "geometric">("geometric");
  const [selected, setSelected] = useState<PatternId>("soft-hex");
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
        <div className="hero-kicker"><span>Interactive field guide</span><span>2D tilings · 2026</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">A geometry of how space divides</p>
            <h1>Hard corners.<br /><em>Soft worlds.</em></h1>
            <p className="hero-deck">From Plato’s polyhedra to Plateau’s foams, a tiny pair of averages can locate an astonishing range of mosaics—and show how straight-edged cells bend into the forms seen in shells, tissues, rivers, and architecture.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#atlas">Explore the symbolic plane <span>↘</span></a>
              <a className="text-link" href="#ideas">Start with the key ideas <span>→</span></a>
            </div>
          </div>
          <div className="hero-pattern" aria-hidden="true">
            <svg viewBox="0 0 600 600">
              <PatternLayer id="soft-hex" softness={1} />
            </svg>
            <div className="hero-caption"><span>v* = 2</span><span>the planar soft-cell frontier</span></div>
          </div>
        </div>
        <div className="hero-facts">
          <div><strong>n̄</strong><span>cells meeting at an average node</span></div>
          <div><strong>v̄</strong><span>nodes around an average cell</span></div>
          <div><strong>v*</strong><span>actual sharp corners that remain</span></div>
        </div>
      </header>

      <section className="atlas-section" id="atlas">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 · The atlas</p>
            <h2>One chart.<br />Two ways of seeing.</h2>
          </div>
          <p>Topology counts meetings. Geometry asks whether those meetings are actually sharp. Switch views, then hover over a point to preview it or click to keep it in the viewer.</p>
        </div>

        <div className="atlas-tabs" role="tablist" aria-label="Chart mode">
          <button className={mode === "combinatorial" ? "active" : ""} onClick={() => {
            setMode("combinatorial");
            setPreview(null);
            const current = POINTS.find((point) => point.id === selected);
            if (current?.family !== "classical") setSelected(selected === "soft-square" ? "square" : "hex");
          }} role="tab" aria-selected={mode === "combinatorial"}>
            <span>01</span> Combinatorial plane <small>who meets whom</small>
          </button>
          <button className={mode === "geometric" ? "active" : ""} onClick={() => { setMode("geometric"); setPreview(null); }} role="tab" aria-selected={mode === "geometric"}>
            <span>02</span> Corner plane <small>where corners survive</small>
          </button>
        </div>

        <div className="atlas-grid">
          <div>
            <TilingChart mode={mode} active={activeId} onPreview={setPreview} onSelect={setSelected} />
            <div className="chart-explainer">
              <span>{mode === "combinatorial" ? "Euler’s balance" : "Two-vertex theorem"}</span>
              <p>{mode === "combinatorial" ? "For large balanced planar tilings, 1/n̄ + 1/v̄ = 1/2. The familiar triangle–square–hexagon trio sits on the highlighted convex segment." : "Smooth a junction and the topological counts stay put while sharp-corner counts move toward the origin. Normal periodic planar cells stop at v* = 2."}</p>
            </div>
          </div>
          <TilingViewer key={activePoint.id} point={activePoint} />
        </div>
      </section>

      <section className="ideas-section" id="ideas">
        <div className="section-heading light">
          <div><p className="eyebrow">02 · The key ideas</p><h2>The route from<br />Plato to Plateau.</h2></div>
          <p>Four moves are enough to follow the story: count, constrain, bend, then look back at nature.</p>
        </div>
        <div className="ideas-list">
          <article>
            <span className="idea-number">I</span>
            <div><p className="idea-kicker">Count</p><h3>A mosaic gets an address.</h3><p>Average how many cells meet at a node, n̄, and how many nodes surround a cell, v̄. Many visually different tilings share the same address.</p></div>
            <div className="idea-formula">1/n̄ + 1/v̄ = 1/2</div>
          </article>
          <article>
            <span className="idea-number">II</span>
            <div><p className="idea-kicker">Constrain</p><h3>Convexity picks out a window.</h3><p>For ordinary convex edge-to-edge mosaics, both averages are at least three. On the Euler curve this leaves the arc from hexagons (3,6) through squares (4,4) to triangles (6,3).</p></div>
            <div className="mini-axis"><i /><b /><i /></div>
          </article>
          <article>
            <span className="idea-number">III</span>
            <div><p className="idea-kicker">Bend</p><h3>Adjacency survives; corners do not.</h3><p>Curving an edge can turn a sharp meeting into a smooth one without cutting or gluing the tiling. That keeps (n̄,v̄) fixed but lowers the corner counts (n*,v*).</p></div>
            <div className="bend-demo"><span /><span /><span /></div>
          </article>
          <article>
            <span className="idea-number">IV</span>
            <div><p className="idea-kicker">Minimize</p><h3>Soft cells live on the frontier.</h3><p>A normal periodic planar cell cannot lose every corner: the lower bound is two. In three dimensions the corresponding minimum is zero—opening a route toward foams and minimal surfaces.</p></div>
            <div className="soft-symbol">2<span>corners in 2D</span></div>
          </article>
        </div>
        <aside className="nuance-card">
          <span>About those “regions”</span>
          <p>Your memory is right in spirit, with an important caveat. Convex normal mosaics fit inside the central arc, but these two averages alone cannot certify convexity—some non-convex tilings share the same address. The genuinely new region appears when we count <em>sharp corners</em>: smooth junctions move below the classical curve and soft cells reach the v* = 2 frontier while retaining their original adjacency.</p>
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
