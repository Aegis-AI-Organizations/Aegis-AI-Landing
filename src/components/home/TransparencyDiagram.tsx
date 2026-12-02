"use client";
import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import { useLanguage } from "../../i18n/Language";
import { useInView } from "../site/motion";

type Geo = {
  kind: "wide" | "tall";
  W: number;
  H: number;
  boundary: number;
  slabX: number;
  slabW: number;
  slabH: number;
  topY: number;
  bottomY: number;
  tile: number;
  /** Colonnes (x) et lignes (décalage y depuis le haut de la plaque) des tuiles. */
  cols: number[];
  rows: number[];
  wireX: number;
  chipW: number;
  chipH: number;
  glintCols: number[];
  glintY: number;
  fall: number;
  hit: number;
};

const WIDE: Geo = {
  kind: "wide",
  W: 560,
  H: 430,
  boundary: 215,
  slabX: 40,
  slabW: 480,
  slabH: 110,
  topY: 40,
  bottomY: 300,
  tile: 44,
  cols: [98, 162, 226, 290, 354, 418],
  rows: [25],
  wireX: 312,
  chipW: 44,
  chipH: 22,
  glintCols: [184, 248, 376],
  glintY: 18,
  fall: 48,
  hit: 2,
};

const TALL: Geo = {
  kind: "tall",
  W: 360,
  H: 600,
  boundary: 330,
  slabX: 2,
  slabW: 356,
  slabH: 178,
  topY: 62,
  bottomY: 420,
  tile: 52,
  cols: [84, 154, 224],
  rows: [22, 88],
  wireX: 300,
  chipW: 52,
  chipH: 24,
  glintCols: [110, 180, 250],
  glintY: 26,
  fall: 54,
  hit: 1,
};

const noSubscribe = () => () => {};

/** Libellés du schéma ; par défaut ceux de la section Transparence de l'accueil. */
export type DiagramLabels = {
  aegis: string;
  you: string;
  top: string;
  bottom: string;
  agent: string;
  wire: string;
  boundary: string;
};

/** Un schéma (une géométrie) : formes en SVG, libellés en HTML à taille de texte fixe. */
function Variant({ g, l }: { g: Geo; l: DiagramLabels }) {
  const pct = (v: number, total: number) => `${(v / total) * 100}%`;
  const at = (x: number, y: number): CSSProperties => ({
    left: pct(x, g.W),
    top: pct(y, g.H),
  });
  const endAt = (x: number, y: number): CSSProperties => ({
    right: pct(g.W - x, g.W),
    top: pct(y, g.H),
  });
  const tall = g.kind === "tall";
  const chipTop = g.bottomY - g.chipH;
  const wireTop = g.topY + g.slabH;
  const tiles = g.rows.flatMap((ry) => g.cols.map((cx) => ({ x: cx, y: ry })));

  const slab = (y: number, side: "top" | "bottom") => (
    <g className={side === "top" ? "s-c" : "s-a"}>
      <rect
        className={`td-slab ${side}`}
        x={g.slabX}
        y={y}
        width={g.slabW}
        height={g.slabH}
        rx="18"
      />
      {tiles.map((tile, i) => (
        <rect
          key={i}
          className={`td-tile ${side === "top" && i === g.hit ? "hit" : ""}`}
          x={tile.x}
          y={y + tile.y}
          width={g.tile}
          height={g.tile}
          rx="10"
        />
      ))}
      {side === "bottom" &&
        tiles.map((tile, i) => (
          <circle
            key={i}
            className="td-ok"
            cx={tile.x + 11}
            cy={y + tile.y + 11}
            r="2.5"
          />
        ))}
    </g>
  );

  return (
    <div
      className={`td-v ${g.kind}`}
      style={{ aspectRatio: `${g.W} / ${g.H}` }}
    >
      <svg viewBox={`0 0 ${g.W} ${g.H}`} aria-hidden="true">
        <line
          className="td-boundary"
          x1="0"
          y1={g.boundary}
          x2={g.W}
          y2={g.boundary}
        />
        {slab(g.topY, "top")}
        {slab(g.bottomY, "bottom")}
        <rect
          className="td-chip s-a"
          x={g.wireX - g.chipW / 2}
          y={chipTop}
          width={g.chipW}
          height={g.chipH}
          rx="6"
        />
        <path
          className="td-wire s-b"
          d={`M${g.wireX} ${chipTop} V${wireTop}`}
          pathLength="1"
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            className="td-up"
            cx="0"
            cy="0"
            r="3"
            style={{ "--i": i, "--s": `${25 + i * 30}%` } as CSSProperties}
          />
        ))}
        {g.glintCols.map((x, i) => (
          <circle
            key={x}
            className="td-glint"
            cx={x}
            cy={g.glintY}
            r="2.5"
            style={{ "--i": i, "--fall": `${g.fall}px` } as CSSProperties}
          />
        ))}
      </svg>
      <span
        className="td-bword label acc"
        style={
          tall
            ? { ...at(g.W / 2, g.boundary), transform: "translate(-50%, -50%)" }
            : endAt(g.W, g.boundary)
        }
      >
        {l.boundary}
      </span>
      <span
        className="td-zone label acc s-c"
        style={
          tall
            ? at(0, 0)
            : { ...at(0, g.boundary - 8), transform: "translateY(-100%)" }
        }
      >
        {l.aegis}
      </span>
      <span
        className="td-zone label s-a"
        style={at(0, g.boundary + (tall ? 12 : 8))}
      >
        {l.you}
      </span>
      <span
        className="td-t acc s-c"
        style={at(tall ? 22 : 60, g.topY + g.slabH - (tall ? 24 : 26))}
      >
        {l.top}
      </span>
      <span
        className="td-t s-a"
        style={at(tall ? 22 : 60, g.bottomY + g.slabH - (tall ? 24 : 26))}
      >
        {l.bottom}
      </span>
      <span
        className="td-t mid end s-a"
        style={endAt(g.wireX - g.chipW / 2 - 10, chipTop + g.chipH / 2)}
      >
        {l.agent}
      </span>
      <span
        className="td-t wire end s-b"
        style={
          tall
            ? endAt(g.wireX - 14, wireTop + 22)
            : { ...at(g.wireX + 14, 158), textAlign: "left" }
        }
      >
        {l.wire}
      </span>
    </div>
  );
}

/**
 * Coupe 2D de la frontière de confiance : la production et l'agent en bas, la copie
 * isolée en haut. Deux géométries (paysage, portrait) rendues ensemble ; le CSS n'en
 * affiche qu'une. L'apparition suit l'ordre des étapes (CSS seul, une fois à l'entrée
 * dans l'écran) ; sans animation, tout est affiché dans son état final.
 */
export function TransparencyDiagram({
  labels,
  ariaLabel,
}: {
  labels?: Partial<DiagramLabels>;
  ariaLabel?: string;
} = {}) {
  const { t } = useLanguage();
  const l: DiagramLabels = {
    aegis: t("Chez Aegis · France"),
    you: t("Chez vous"),
    top: t("Copie isolée"),
    bottom: t("Votre production"),
    agent: t("Agent Aegis"),
    wire: t("noms · versions · connexions"),
    boundary: t("Frontière"),
    ...labels,
  };
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, 0.2);
  // Faux avant l'hydratation : sans JavaScript, les animations tournent d'elles-mêmes.
  const armed = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const label =
    ariaLabel ??
    `${l.you}, ${l.aegis} : ${t("Il lit")}, ${t("Il clone")}, ${t(
      "Il attaque",
    )}, ${t("Vous recevez")}`;
  return (
    <figure className="td">
      <div
        ref={box}
        className={`td-box ${armed ? "armed" : ""} ${seen ? "in" : ""}`}
        role="img"
        aria-label={label}
      >
        <Variant g={WIDE} l={l} />
        <Variant g={TALL} l={l} />
      </div>
    </figure>
  );
}
