import { useRef } from "react";
import type { Chapter } from "../content/work";
import { chapters } from "../content/work";
import { useReveal } from "../hooks/useReveal";
import { useTimelineDraw } from "../hooks/useTimelineDraw";
import { TimelineSquirrel } from "./TimelineSquirrel";
import { WindowCard } from "./WindowCard";
import styles from "./WorkSection.module.css";

function ChapterItem({ chapter }: { chapter: Chapter }) {
  return (
    <article className={styles.chapter} data-chapter>
      <div className={styles.index}>
        {chapter.marker ? chapter.marker : null}
        <small>{chapter.when}</small>
      </div>
      <div className={styles.rail} data-rail="" aria-hidden="true">
        <span className={styles.fill} />
      </div>
      <div className={styles.body}>
        <h3>{chapter.title}</h3>
        {chapter.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
        {chapter.card ? (
          <div className={styles.card}>
            <WindowCard card={chapter.card} />
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function WorkSection() {
  const headRef = useReveal<HTMLDivElement>();
  const timelineRef = useRef<HTMLDivElement>(null);
  useTimelineDraw(timelineRef);

  return (
    <section className={`wrap ${styles.section}`} id="work">
      <div ref={headRef} className={`reveal ${styles.head}`}>
        <h2>Work</h2>
      </div>
      <div ref={timelineRef} className={styles.timeline}>
        <TimelineSquirrel />
        {chapters.map((chapter) => (
          <ChapterItem chapter={chapter} key={chapter.title} />
        ))}
      </div>
    </section>
  );
}