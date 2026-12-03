import { chapters } from "../content/work";
import { WindowCard } from "./WindowCard";
import styles from "./WorkSection.module.css";

export function WorkSection() {
  return (
    <section className={`wrap ${styles.section}`} id="work">
      <div className={styles.head}>
        <h2>Work, newest first</h2>
        <p>01 → 06</p>
      </div>
      <div>
        {chapters.map((chapter) => (
          <article className={styles.chapter} key={chapter.index}>
            <div className={styles.index}>
              {chapter.index}
              <small>{chapter.when}</small>
            </div>
            <div className={styles.rail} aria-hidden="true" />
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
        ))}
      </div>
    </section>
  );
}
