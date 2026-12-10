import { useRef } from "react";
import { useTimelineSquirrel } from "../hooks/useTimelineSquirrel";
import idleSrc from "../assets/squirrel/idle.webp";
import slideSrc from "../assets/squirrel/slide.webp";
import climbSrc from "../assets/squirrel/climb.webp";
import styles from "./TimelineSquirrel.module.css";

/* Paw grip, as a fraction of each image. Keep the matching --grip-x / --grip-y in the CSS. */
const FRAMES = [
  { src: idleSrc, pose: "idle", width: 73, height: 168 },
  { src: slideSrc, pose: "slide", width: 76, height: 168 },
  { src: climbSrc, pose: "climbA", width: 77, height: 168 },
  { src: climbSrc, pose: "climbB", width: 77, height: 168 },
] as const;

function SquirrelMark() {
  return (
    <>
      {FRAMES.map((frame) => (
        <img
          key={frame.pose}
          className={[
            styles.pose,
            frame.pose === "climbA" || frame.pose === "climbB" ? styles.climb : "",
            styles[frame.pose],
          ]
            .filter(Boolean)
            .join(" ")}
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
