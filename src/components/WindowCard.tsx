import { Link } from "react-router-dom";
import type { WindowCardData } from "../content/work";
import styles from "./WindowCard.module.css";

type Props = {
  card: WindowCardData;
};

export function WindowCard({ card }: Props) {
  const crop = card.image.height > card.image.width * 0.6;

  return (
    <article className={styles.window}>
      <div className={styles.titlebar}>
        <span className={styles.dots} aria-hidden="true">
          <i className={styles.red} />
          <i className={styles.yellow} />
          <i className={styles.green} />
        </span>
        <span className={styles.filename}>{card.filename}</span>
      </div>
      <div className={styles.body}>
        <div className={crop ? `${styles.shot} ${styles.shotTop}` : styles.shot}>
          <img
            src={card.image.src}
            alt={card.image.alt}
            width={card.image.width}
            height={card.image.height}
            loading="lazy"
          />
          <span className={styles.label}>{card.image.label ?? "Public site"}</span>
        </div>
        <h4 className={styles.title}>{card.title}</h4>
        <p className={styles.meta}>{card.meta}</p>
        <p className={styles.copy}>{card.copy}</p>
        <ul className={styles.chips}>
          {card.chips.map((chip) => (
            <li key={chip} className={card.warm ? `${styles.chip} ${styles.warm}` : styles.chip}>
              {chip}
            </li>
          ))}
        </ul>
        <div className={styles.cta}>
          <Link to={card.caseStudy.to}>{card.caseStudy.label} →</Link>
          <a href={card.live.href} rel="noopener noreferrer">
            {card.live.label} ↗
          </a>
        </div>
      </div>
    </article>
  );
}
