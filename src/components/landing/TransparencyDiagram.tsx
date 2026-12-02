"use client";
import { useRef, useSyncExternalStore, type CSSProperties } from "react";
import { useLanguage } from "../../i18n/Language";
import { useInView } from "./motion";

const W = 560;
const H = 430;
const BOUNDARY = 215;
const WIRE_X = 312;
const TILES = [0, 1, 2, 3, 4, 5];
const tileX = (i: number) => 98 + i * 64;
const GLINTS = [184, 248, 376];
const HIT = 2;
const pct = (v: number, total: number) => `${(v / total) * 100}%`;
/** Libellés en HTML : leur taille de texte reste fixe quand le schéma se réduit. */
const at = (x: number, y: number): CSSProperties => ({
  left: pct(x, W),
  top: pct(y, H),
});
const endAt = (x: number, y: number): CSSProperties => ({
  right: pct(W - x, W),
  top: pct(y, H),
});
const noSubscribe = () => () => {};

/**
 * Coupe 2D de la frontière de confiance : la production et l'agent en bas, la copie
 * isolée en haut. L'apparition suit l'ordre des étapes (CSS seul, une fois à l'entrée
 * dans l'écran) ; sans animation, tout est affiché dans son état final.
 */
export function TransparencyDiagram() {
  const { t } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, 0.35);
  // Faux avant l'hydratation : sans JavaScript, les animations tournent d'elles-mêmes.
  const armed = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const label = `${t("Chez vous")}, ${t("Chez Aegis · France")} : ${t("Il lit")}, ${t("Il clone")}, ${t("Il attaque")}, ${t("Vous recevez")}`;

  const slab = (y: number, cls: "top" | "bottom") => (
    <g className={cls === "top" ? "s-c" : "s-a"}>
      <rect
        className={`td-slab ${cls}`}
        x="40"
        y={y}
        width="480"
        height="110"
        rx="18"
      />
      {TILES.map((i) => (
        <rect
          key={i}
          className={`td-tile ${cls === "top" && i === HIT ? "hit" : ""}`}
          x={tileX(i)}
          y={y + 25}
          width="44"
          height="44"
          rx="10"
        />
      ))}
      {cls === "bottom" &&
        TILES.map((i) => (
          <circle
            key={i}
            className="td-ok"
            cx={tileX(i) + 11}
            cy={y + 36}
            r="2.5"
          />
        ))}
    </g>
  );

  return (
    <figure className="td">
      <div
        ref={box}
        className={`td-box ${armed ? "armed" : ""} ${seen ? "in" : ""}`}
        role="img"
        aria-label={label}
      >
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <line
            className="td-boundary"
            x1="0"
            y1={BOUNDARY}
            x2={W}
            y2={BOUNDARY}
          />
          {slab(40, "top")}
          {slab(300, "bottom")}
          <rect
            className="td-chip s-a"
            x={WIRE_X - 22}
            y="278"
            width="44"
            height="22"
            rx="6"
          />
          <path
            className="td-wire s-b"
            d={`M${WIRE_X} 278 V150`}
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
          {GLINTS.map((x, i) => (
            <circle
              key={x}
              className="td-glint"
              cx={x}
              cy="18"
              r="2.5"
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </svg>
        <span className="td-bword label acc" style={endAt(W, BOUNDARY)}>
          {t("Frontière")}
        </span>
        <span
          className="td-zone label acc s-c"
          style={{ ...at(0, BOUNDARY - 8), transform: "translateY(-100%)" }}
        >
          {t("Chez Aegis · France")}
        </span>
        <span className="td-zone label s-a" style={at(0, BOUNDARY + 8)}>
          {t("Chez vous")}
        </span>
        <span className="td-t acc s-c" style={at(60, 124)}>
          {t("Copie isolée")}
        </span>
        <span className="td-t s-a" style={at(60, 384)}>
          {t("Votre production")}
        </span>
        <span className="td-t mid end s-a" style={endAt(WIRE_X - 32, 289)}>
          {t("Agent Aegis")}
        </span>
        <span className="td-t wire s-b" style={at(WIRE_X + 14, 158)}>
          {t("noms · versions · connexions")}
        </span>
      </div>
    </figure>
  );
}
