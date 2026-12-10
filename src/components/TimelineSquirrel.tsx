import { useRef } from "react";
import { useTimelineSquirrel } from "../hooks/useTimelineSquirrel";
import styles from "./TimelineSquirrel.module.css";

/* Grip point is (40, 13) in viewBox 0 0 64 134. Keep --grip-x (40/64) and --grip-y (13/134) in sync. */

const IDLE_ARMS = ["M 33.5 58 C 26 46, 29 30, 36.8 15.4", "M 46.5 58 C 54 46, 51 30, 43.2 15.4"];
const SLIDE_ARMS = ["M 36.4 57 C 35.6 40, 36.4 26, 38.2 15", "M 43.6 57 C 44.4 40, 43.6 26, 41.8 15"];
const CLIMB_A_ARMS = ["M 33 56 C 22 38, 28 22, 38.6 15", "M 46 64 C 52 56, 50 46, 41.6 40"];
const CLIMB_B_ARMS = ["M 47 56 C 58 38, 52 22, 41.4 15", "M 34 64 C 28 56, 30 46, 38.4 40"];

const IDLE_LEGS = ["M 35 82 C 28 96, 27 110, 32 120", "M 45 82 C 52 96, 53 110, 48 120"];
const SLIDE_LEGS = ["M 37.8 84 C 37.2 98, 37.4 112, 38 122", "M 42.2 84 C 42.8 98, 42.6 112, 42 122"];
const CLIMB_A_LEGS = ["M 34 82 C 18 64, 16 82, 26 94", "M 46 84 C 50 100, 52 114, 48 124"];
const CLIMB_B_LEGS = ["M 46 82 C 60 66, 61 82, 53 94", "M 34 84 C 30 100, 28 114, 32 124"];

const IDLE_TAIL = "M 30 70 C 14 62, 8 80, 14 96 C 20 114, 36 128, 46 116 C 52 108, 44 100, 36 106";
const SLIDE_TAIL = "M 31 78 C 16 72, 10 56, 14 40 C 18 24, 32 14, 36 26";
const CLIMB_TAIL = "M 30 76 C 14 66, 8 82, 14 98 C 20 114, 36 122, 44 108";

const LEFT_EAR = "M 29 39 C 21 30, 19 18, 25.5 11 L 28 16.5 L 30 8.5 L 32.2 16.8 C 35 24, 37.5 32, 40 37.5 Z";
const RIGHT_EAR = "M 51 39 C 59 30, 61 18, 54.5 11 L 52 16.5 L 50 8.5 L 47.8 16.8 C 45 24, 42.5 32, 40 37.5 Z";
const LEFT_EAR_INNER = "M 27 30 C 24.5 24, 25 16, 28.5 12.5 C 29 18, 31 24, 32.5 30 Z";
const RIGHT_EAR_INNER = "M 53 30 C 55.5 24, 55 16, 51.5 12.5 C 51 18, 49 24, 47.5 30 Z";

function Limbs({
  className,
  paths,
  paws,
  feet,
}: {
  className: string;
  paths: string[];
  paws?: { cx: number; cy: number; rx?: number }[];
  feet?: { cx: number; cy: number }[];
}) {
  return (
    <g className={className}>
      {paths.map((d) => (
        <path key={`${d}-ink`} d={d} fill="none" stroke="var(--outline)" strokeWidth="8" />
      ))}
      {paths.map((d) => (
        <path key={`${d}-fur`} d={d} fill="none" stroke="var(--fur)" strokeWidth="5.5" />
      ))}
      {paws?.map((paw) => (
        <g key={`paw-${paw.cx}-${paw.cy}`}>
          <ellipse
            cx={paw.cx}
            cy={paw.cy}
            rx={paw.rx ?? 3.8}
            ry="3.2"
            fill="var(--cream)"
            stroke="var(--outline)"
            strokeWidth="1.4"
          />
          <path
            d={`M ${paw.cx - 1.6} ${paw.cy + 0.55} Q ${paw.cx} ${paw.cy + 1.8} ${paw.cx + 1.6} ${paw.cy + 0.55}`}
            fill="none"
            stroke="var(--outline)"
            strokeWidth="0.7"
            opacity="0.7"
          />
        </g>
      ))}
      {feet?.map((foot) => (
        <ellipse
          key={`foot-${foot.cx}-${foot.cy}`}
          cx={foot.cx}
          cy={foot.cy}
          rx="4.4"
          ry="2.8"
          fill="var(--cream)"
          stroke="var(--outline)"
          strokeWidth="1.4"
        />
      ))}
    </g>
  );
}

function Tail({ className, d }: { className: string; d: string }) {
  return (
    <g className={className}>
      <path d={d} fill="none" stroke="var(--outline)" strokeWidth="14.2" />
      <path d={d} fill="none" stroke="var(--tail)" strokeWidth="11" />
      <path d={d} fill="none" stroke="var(--tail-light)" strokeWidth="4.2" />
    </g>
  );
}

function SquirrelMark() {
  const pose = styles.pose;
  return (
    <svg className={styles.svg} viewBox="0 0 64 134" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <Tail className={`${pose} ${styles.idle}`} d={IDLE_TAIL} />
      <Tail className={`${pose} ${styles.slide}`} d={SLIDE_TAIL} />
      <Tail className={`${pose} ${styles.climb}`} d={CLIMB_TAIL} />

      <Limbs
        className={`${pose} ${styles.idle}`}
        paths={IDLE_LEGS}
        feet={[
          { cx: 32, cy: 121.4 },
          { cx: 48, cy: 121.4 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.slide}`}
        paths={SLIDE_LEGS}
        feet={[
          { cx: 37.8, cy: 123.2 },
          { cx: 42.2, cy: 123.2 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbA}`}
        paths={CLIMB_A_LEGS}
        feet={[
          { cx: 25.2, cy: 95.4 },
          { cx: 48, cy: 125.2 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbB}`}
        paths={CLIMB_B_LEGS}
        feet={[
          { cx: 53.2, cy: 95.4 },
          { cx: 32, cy: 125.2 },
        ]}
      />

      <g>
        <ellipse cx="40" cy="72" rx="13.6" ry="15.8" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.5" />
        <ellipse cx="40" cy="75.5" rx="4.4" ry="9.6" fill="var(--fur-deep)" opacity="0.48" />
        <ellipse cx="40" cy="44" rx="12.8" ry="12.2" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.5" />
        <path d={LEFT_EAR} fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.45" />
        <path d={RIGHT_EAR} fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.45" />
        <path d={LEFT_EAR_INNER} fill="var(--ear)" />
        <path d={RIGHT_EAR_INNER} fill="var(--ear)" />
        <ellipse cx="40" cy="39" rx="6.2" ry="4.2" fill="var(--fur-light)" opacity="0.95" />
      </g>

      <Limbs
        className={`${pose} ${styles.idle}`}
        paths={IDLE_ARMS}
        paws={[
          { cx: 36.8, cy: 13, rx: 3.9 },
          { cx: 43.2, cy: 13, rx: 3.9 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.slide}`}
        paths={SLIDE_ARMS}
        paws={[
          { cx: 38, cy: 13, rx: 3.5 },
          { cx: 42, cy: 13, rx: 3.5 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbA}`}
        paths={CLIMB_A_ARMS}
        paws={[
          { cx: 38.6, cy: 13, rx: 3.8 },
          { cx: 41.4, cy: 40, rx: 3.35 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbB}`}
        paths={CLIMB_B_ARMS}
        paws={[
          { cx: 41.4, cy: 13, rx: 3.8 },
          { cx: 38.6, cy: 40, rx: 3.35 },
        ]}
      />
    </svg>
  );
}

export function TimelineSquirrel() {
  const spineRef = useRef<HTMLDivElement>(null);
  useTimelineSquirrel(spineRef);

  return (
    <div ref={spineRef} className={styles.spine} aria-hidden="true">
      <div className={styles.track} />
      <div className={styles.rope} />
      <div className={styles.squirrel} data-squirrel="" data-pose="idle">
        <SquirrelMark />
      </div>
    </div>
  );
}
