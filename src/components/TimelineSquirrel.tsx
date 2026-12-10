import { useRef } from "react";
import { useTimelineSquirrel } from "../hooks/useTimelineSquirrel";
import idleSrc from "../assets/squirrel/idle.webp";
import slideSrc from "../assets/squirrel/slide.webp";
import climbSrc from "../assets/squirrel/climb.webp";
import styles from "./TimelineSquirrel.module.css";

/* Paw grip, as a fraction of each image. Keep the matching --grip-x / --grip-y in the CSS. */
const FRAMES = [
  { src: idleSrc, frame: "idle", width: 73, height: 168 },
  { src: slideSrc, frame: "slide", width: 76, height: 168 },
  { src: climbSrc, frame: "climb", width: 77, height: 168 },
  { src: climbSrc, frame: "climb-foot-l", width: 77, height: 168 },
  { src: climbSrc, frame: "climb-foot-r", width: 77, height: 168 },
] as const;

function SquirrelMark() {
  return (
    <>
      {FRAMES.map((frame) => (
        <img
          key={frame.frame}
          className={styles.frame}
          data-frame={frame.frame}
          src={frame.src}
          alt=""
          width={frame.width}
          height={frame.height}
          decoding="async"
          draggable={false}
          aria-hidden="true"
        />
      ))}
    </>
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
