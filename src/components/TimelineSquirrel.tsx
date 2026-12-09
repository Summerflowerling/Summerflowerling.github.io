import { useRef } from "react";
import { useTimelineSquirrel } from "../hooks/useTimelineSquirrel";
import styles from "./TimelineSquirrel.module.css";

/* Grip point is (34, 13) in viewBox 0 0 56 110. Keep --grip-x (34/56) and --grip-y (13/110) in sync. */

const IDLE_ARMS = ["M 27 52 C 18 40, 20 24, 30.2 14", "M 41 52 C 50 40, 48 24, 37.8 14"];
const SLIDE_ARMS = ["M 28 52 C 24 36, 27 22, 31.5 14", "M 40 52 C 44 36, 41 22, 36.5 14"];
const CLIMB_A_ARMS = ["M 27 52 C 16 36, 18 22, 30.4 14", "M 41 50 C 49 44, 47 34, 39.2 30"];
const CLIMB_B_ARMS = ["M 41 52 C 52 36, 50 22, 37.6 14", "M 27 50 C 19 44, 21 34, 28.8 30"];

const IDLE_LEGS = ["M 28 74 C 21 82, 20 90, 24 97", "M 40 74 C 47 82, 48 90, 44 97"];
const SLIDE_LEGS = ["M 31.5 74 C 31 84, 31.2 92, 31.6 98", "M 36.5 74 C 37 84, 36.8 92, 36.4 98"];
const CLIMB_A_LEGS = ["M 28 72 C 16 62, 14 72, 21 79", "M 40 74 C 46 84, 48 94, 45 101"];
const CLIMB_B_LEGS = ["M 40 72 C 52 62, 54 72, 47 79", "M 28 74 C 22 84, 20 94, 23 101"];

const IDLE_TAIL =
  "M 30 68 C 14 62, 4 76, 7 90 C 10 104, 26 108, 36 97 C 43 90, 29 95, 25 86 C 21 77, 32 73, 32 68 Z";
const SLIDE_TAIL =
  "M 27 58 C 12 56, 3 44, 6 30 C 9 17, 23 15, 33 26 C 39 33, 27 31, 23 39 C 19 47, 29 52, 29 58 Z";
const CLIMB_TAIL =
  "M 30 66 C 14 58, 4 70, 8 84 C 12 98, 28 103, 37 92 C 43 84, 29 90, 26 80 C 23 71, 32 69, 32 66 Z";

const IDLE_SHINE = "M 16 80 C 12 90, 18 100, 28 95 C 20 93, 14 86, 18 78 Z";
const SLIDE_SHINE = "M 14 40 C 10 30, 16 20, 26 24 C 18 26, 12 34, 16 42 Z";
const CLIMB_SHINE = "M 15 76 C 11 86, 18 96, 28 90 C 20 88, 13 82, 17 74 Z";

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
        <path key={`${d}-ink`} d={d} fill="none" stroke="var(--outline)" strokeWidth="7.2" />
      ))}
      {paths.map((d) => (
        <path key={`${d}-fur`} d={d} fill="none" stroke="var(--fur)" strokeWidth="4.7" />
      ))}
      {paws?.map((paw) => (
        <ellipse
          key={`paw-${paw.cx}-${paw.cy}`}
          cx={paw.cx}
          cy={paw.cy}
          rx={paw.rx ?? 2.6}
          ry="2.45"
          fill="var(--cream)"
          stroke="var(--outline)"
          strokeWidth="1.45"
        />
      ))}
      {feet?.map((foot) => (
        <ellipse
          key={`foot-${foot.cx}-${foot.cy}`}
          cx={foot.cx}
          cy={foot.cy}
          rx="3.5"
          ry="2.35"
          fill="var(--cream)"
          stroke="var(--outline)"
          strokeWidth="1.45"
        />
      ))}
    </g>
  );
}

function Tail({ className, d, shine }: { className: string; d: string; shine: string }) {
  return (
    <g className={className}>
      <path d={d} fill="var(--tail)" stroke="var(--outline)" strokeWidth="1.7" />
      <path d={shine} fill="var(--tail-light)" />
    </g>
  );
}

function SquirrelMark() {
  const pose = styles.pose;
  return (
    <svg className={styles.svg} viewBox="0 0 56 110" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <Tail className={`${pose} ${styles.idle}`} d={IDLE_TAIL} shine={IDLE_SHINE} />
      <Tail className={`${pose} ${styles.slide}`} d={SLIDE_TAIL} shine={SLIDE_SHINE} />
      <Tail className={`${pose} ${styles.climb}`} d={CLIMB_TAIL} shine={CLIMB_SHINE} />

      <Limbs
        className={`${pose} ${styles.idle}`}
        paths={IDLE_LEGS}
        feet={[
          { cx: 24, cy: 98.2 },
          { cx: 44, cy: 98.2 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.slide}`}
        paths={SLIDE_LEGS}
        feet={[
          { cx: 31.6, cy: 99 },
          { cx: 36.4, cy: 99 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbA}`}
        paths={CLIMB_A_LEGS}
        feet={[
          { cx: 20.5, cy: 80 },
          { cx: 45, cy: 102 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbB}`}
        paths={CLIMB_B_LEGS}
        feet={[
          { cx: 47.5, cy: 80 },
          { cx: 23, cy: 102 },
        ]}
      />

      <g>
        <ellipse cx="25.5" cy="27.5" rx="4.6" ry="7.2" transform="rotate(-26 25.5 27.5)" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.6" />
        <ellipse cx="42.5" cy="27.5" rx="4.6" ry="7.2" transform="rotate(26 42.5 27.5)" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.6" />
        <ellipse cx="26.2" cy="28.4" rx="2.3" ry="4" transform="rotate(-26 26.2 28.4)" fill="var(--ear)" />
        <ellipse cx="41.8" cy="28.4" rx="2.3" ry="4" transform="rotate(26 41.8 28.4)" fill="var(--ear)" />
        <ellipse cx="34" cy="63" rx="12.2" ry="15.2" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.6" />
        <ellipse cx="34" cy="66" rx="4" ry="8.5" fill="var(--fur-deep)" opacity="0.55" />
        <ellipse cx="34" cy="37" rx="11.2" ry="11.4" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.6" />
        <ellipse cx="34" cy="33.5" rx="5" ry="4.2" fill="var(--fur-light)" opacity="0.85" />
      </g>

      <Limbs
        className={`${pose} ${styles.idle}`}
        paths={IDLE_ARMS}
        paws={[
          { cx: 30.2, cy: 13 },
          { cx: 37.8, cy: 13 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.slide}`}
        paths={SLIDE_ARMS}
        paws={[
          { cx: 31.6, cy: 13, rx: 2.35 },
          { cx: 36.4, cy: 13, rx: 2.35 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbA}`}
        paths={CLIMB_A_ARMS}
        paws={[
          { cx: 30.6, cy: 13, rx: 2.7 },
          { cx: 39.2, cy: 30, rx: 2.45 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbB}`}
        paths={CLIMB_B_ARMS}
        paws={[
          { cx: 37.4, cy: 13, rx: 2.7 },
          { cx: 28.8, cy: 30, rx: 2.45 },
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
