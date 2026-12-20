import { motion, useReducedMotion } from "motion/react";

const ISO = "matrix(0.866 0.5 -0.866 0.5 260 0)";
const THICKNESS = 18;
const ease = [0.22, 1, 0.36, 1];

const G = "var(--color-evergreen)";
const M = "var(--color-mist)";
const L = "var(--color-lilac)";

/* What is drawn on top of each slab: a screen, a set of routes, a table. */
function Face({ kind }) {
  if (kind === 0) {
    return (
      <g fill="currentColor">
        <circle cx="30" cy="30" r="5" />
        <circle cx="46" cy="30" r="5" />
        <rect x="24" y="52" width="60" height="164" rx="6" opacity="0.35" />
        <rect x="98" y="52" width="118" height="66" rx="6" />
        <rect x="98" y="132" width="53" height="84" rx="6" opacity="0.35" />
        <rect x="163" y="132" width="53" height="84" rx="6" opacity="0.35" />
      </g>
    );
  }
  if (kind === 1) {
    return (
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M44 120H96M144 120H170Q186 120 186 104V60M170 120Q186 120 186 136V180M96 120" />
        <rect x="96" y="96" width="48" height="48" rx="8" fill="currentColor" />
        <circle cx="34" cy="120" r="11" fill="currentColor" />
        <circle cx="186" cy="48" r="11" fill="currentColor" />
        <circle cx="186" cy="192" r="11" fill="currentColor" />
      </g>
    );
  }
  return (
    <g fill="currentColor">
      <rect x="24" y="24" width="192" height="30" rx="6" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={24 + col * 66}
            y={66 + row * 39}
            width="60"
            height="30"
            rx="6"
            opacity="0.35"
          />
        ))
      )}
    </g>
  );
}

function Slab({ kind, lit, y }) {
  const top = lit ? L : G;
  return (
    <motion.g
      initial={false}
      animate={{ y }}
      transition={{ duration: 0.9, ease }}
    >
      {/* Stacked copies make the side wall */}
      {Array.from({ length: THICKNESS }, (_, i) => (
        <g key={i} transform={`translate(0 ${THICKNESS - i})`}>
          <rect
            transform={ISO}
            width="240"
            height="240"
            rx="26"
            fill={lit ? M : G}
            stroke={i === 0 && !lit ? L : "none"}
            strokeWidth="1.5"
            className="transition-[fill] duration-500"
          />
        </g>
      ))}
      <g transform={ISO} style={{ color: lit ? G : L }} className="transition-colors duration-500">
        <rect
          width="240"
          height="240"
          rx="26"
          fill={top}
          stroke={L}
          strokeWidth="1.5"
          className="transition-[fill] duration-500"
        />
        <Face kind={kind} />
      </g>
    </motion.g>
  );
}

/* Interface, API and database drawn as three slabs that answer the list beside them. */
export default function StackDrawing({ lit, open }) {
  const still = useReducedMotion();
  const together = lit.length === 3;
  const spread = open || still;
  const gap = !spread ? 24 : together ? 46 : 140;
  const base = 70 + (140 - gap);

  return (
    <svg viewBox="0 0 520 660" className="mx-auto block w-full max-w-lg" aria-hidden="true">
      {[2, 1, 0].map((i) => {
        // Slabs above the chosen one lift away so its surface can be seen.
        const raised = spread && !together && i < lit[0] ? -66 : 0;
        return <Slab key={i} kind={i} lit={spread && lit.includes(i)} y={base + i * gap + raised} />;
      })}
    </svg>
  );
}
