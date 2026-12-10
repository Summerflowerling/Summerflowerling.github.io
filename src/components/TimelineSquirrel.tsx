import { useRef } from "react";
import { useTimelineSquirrel } from "../hooks/useTimelineSquirrel";
import styles from "./TimelineSquirrel.module.css";

/* Grip point is (58, 16.4) in viewBox 0 0 86 140. Keep --grip-x (58/86) and --grip-y (16.4/140) in sync. */

const IDLE_ARMS = ["M 50 48 C 46 36, 50 26, 54.2 18", "M 66 48 C 70 36, 66 26, 61.8 18"];
const SLIDE_ARMS = ["M 52 46 C 51 34, 53 26, 55.4 18", "M 64 46 C 65 34, 63 26, 60.6 18"];
const CLIMB_A_ARMS = ["M 50 50 C 44 38, 50 26, 56 18", "M 66 52 C 70 46, 66 40, 60 36"];
const CLIMB_B_ARMS = ["M 66 50 C 72 38, 66 26, 60 18", "M 50 52 C 46 46, 50 40, 56 36"];

const IDLE_LEGS = ["M 52 108 C 48 114, 48 120, 51 124", "M 64 108 C 68 114, 68 120, 65 124"];
const SLIDE_LEGS = ["M 55 108 C 54.4 116, 55 122, 56 126", "M 61 108 C 61.6 116, 61 122, 60 126"];
const CLIMB_A_LEGS = ["M 52 104 C 40 94, 38 104, 46 110", "M 62 108 C 64 116, 62 122, 60 126"];
const CLIMB_B_LEGS = ["M 64 104 C 76 94, 78 104, 70 110", "M 54 108 C 52 116, 54 122, 56 126"];

const TAIL =
  "M 50 108 C 36 116, 22 112, 20 102 C 10 106, 4 96, 14 90 C 2 86, 2 72, 14 66 C 4 60, 6 46, 16 42 C 10 32, 14 18, 26 16 C 22 8, 38 6, 44 16 C 50 10, 56 22, 52 34 C 60 30, 58 48, 56 64 C 62 78, 60 96, 52 106 Z";
const TAIL_STRIPE = "M 46 100 C 32 94, 22 76, 24 56 C 26 40, 34 24, 42 28";

const LEFT_EAR = "M 47 40 L 44 30 L 54 39 Z";
const RIGHT_EAR = "M 69 40 L 72 30 L 62 39 Z";
const LEFT_EAR_INNER = "M 47.4 38 L 45.4 32 L 52 37.5 Z";
const RIGHT_EAR_INNER = "M 68.6 38 L 70.6 32 L 64 37.5 Z";

function Limbs({
  className,
  paths,
  paws,
  feet,
  stroke = 11,
}: {
  className: string;
  paths: string[];
  paws?: { cx: number; cy: number; rx?: number }[];
  feet?: { cx: number; cy: number }[];
  stroke?: number;
}) {
  const fur = stroke - 3.2;
  return (
    <g className={className}>
      {paths.map((d) => (
        <path key={`${d}-ink`} d={d} fill="none" stroke="var(--outline)" strokeWidth={stroke} />
      ))}
      {paths.map((d) => (
        <path key={`${d}-fur`} d={d} fill="none" stroke="var(--fur)" strokeWidth={fur} />
      ))}
      {paws?.map((paw) => (
        <ellipse
          key={`paw-${paw.cx}-${paw.cy}`}
          cx={paw.cx}
          cy={paw.cy}
          rx={paw.rx ?? 3.4}
          ry="2.9"
          fill="var(--cream)"
          stroke="var(--outline)"
          strokeWidth="1.25"
        />
      ))}
      {feet?.map((foot) => (
        <ellipse
          key={`foot-${foot.cx}-${foot.cy}`}
          cx={foot.cx}
          cy={foot.cy}
          rx="4"
          ry="2.4"
          fill="var(--cream)"
          stroke="var(--outline)"
          strokeWidth="1.25"
        />
      ))}
    </g>
  );
}

function Tail({ className, shift }: { className: string; shift?: string }) {
  return (
    <g className={className} transform={shift}>
      <path d={TAIL} fill="var(--tail)" stroke="var(--outline)" strokeWidth="1.5" />
      <path d={TAIL_STRIPE} fill="none" stroke="var(--tail-light)" strokeWidth="10" />
    </g>
  );
}

function SquirrelMark() {
  const pose = styles.pose;
  return (
    <svg className={styles.svg} viewBox="0 0 86 140" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <Tail className={`${pose} ${styles.idle}`} />
      <Tail className={`${pose} ${styles.slide}`} shift="translate(-2 -10)" />
      <Tail className={`${pose} ${styles.climb}`} shift="translate(-4 -4)" />

      <Limbs
        className={`${pose} ${styles.idle}`}
        paths={IDLE_LEGS}
        stroke={10}
        feet={[
          { cx: 51, cy: 125 },
          { cx: 65, cy: 125 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.slide}`}
        paths={SLIDE_LEGS}
        stroke={10}
        feet={[
          { cx: 56, cy: 127 },
          { cx: 60, cy: 127 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbA}`}
        paths={CLIMB_A_LEGS}
        stroke={10}
        feet={[
          { cx: 45, cy: 111 },
          { cx: 60, cy: 127 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbB}`}
        paths={CLIMB_B_LEGS}
        stroke={10}
        feet={[
          { cx: 71, cy: 111 },
          { cx: 56, cy: 127 },
        ]}
      />

      <path
        d="M 58 56 C 74 60, 78 80, 74 100 C 71 116, 65 122, 58 122 C 51 122, 45 116, 42 100 C 38 80, 42 60, 58 56 Z"
        fill="var(--fur)"
        stroke="var(--outline)"
        strokeWidth="1.5"
      />

      <Limbs className={`${pose} ${styles.idle}`} paths={IDLE_ARMS} stroke={12} />
      <Limbs className={`${pose} ${styles.slide}`} paths={SLIDE_ARMS} stroke={12} />
      <Limbs className={`${pose} ${styles.climbA}`} paths={CLIMB_A_ARMS} stroke={12} />
      <Limbs className={`${pose} ${styles.climbB}`} paths={CLIMB_B_ARMS} stroke={12} />

      <ellipse cx="58" cy="46" rx="16.5" ry="15.2" fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.5" />
      <path d={LEFT_EAR} fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.3" />
      <path d={RIGHT_EAR} fill="var(--fur)" stroke="var(--outline)" strokeWidth="1.3" />
      <path d={LEFT_EAR_INNER} fill="var(--ear)" />
      <path d={RIGHT_EAR_INNER} fill="var(--ear)" />

      <Limbs
        className={`${pose} ${styles.idle}`}
        paths={[]}
        paws={[
          { cx: 54.2, cy: 16.4, rx: 3.4 },
          { cx: 61.8, cy: 16.4, rx: 3.4 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.slide}`}
        paths={[]}
        paws={[
          { cx: 55.4, cy: 16.4, rx: 3.2 },
          { cx: 60.6, cy: 16.4, rx: 3.2 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbA}`}
        paths={[]}
        paws={[
          { cx: 58, cy: 16.4, rx: 3.3 },
          { cx: 60, cy: 36, rx: 2.9 },
        ]}
      />
      <Limbs
        className={`${pose} ${styles.climbB}`}
        paths={[]}
        paws={[
          { cx: 58, cy: 16.4, rx: 3.3 },
          { cx: 56, cy: 36, rx: 2.9 },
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
