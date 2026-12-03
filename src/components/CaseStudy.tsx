import { Link } from "react-router-dom";
import type { CaseSection, CaseStudyContent, Shot } from "../content/types";
import { useReveal } from "../hooks/useReveal";
import styles from "./CaseStudy.module.css";

function ShotImage({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  if (!shot.src) {
    return (
      <div className={styles.placeholder}>
        Screenshot to come
        <br />
        {shot.label}
      </div>
    );
  }

  return (
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

function Frame({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  const top = shot.position === "top";

  if (shot.caption) {
    return (
      <figure className={styles.figure}>
        <div className={shot.frame === "phone" ? styles.device : `${styles.shot} ${styles.filled}`}>
          <ShotImage shot={shot} priority={priority} />
        </div>
        <figcaption>
          <span className={styles.kicker}>{shot.label}</span>
          <p>{shot.caption}</p>
        </figcaption>
      </figure>
    );
  }

  return (
    <div className={top ? `${styles.shot} ${styles.top}` : styles.shot}>
      <ShotImage shot={shot} priority={priority} />
      <span className={styles.label}>{shot.src ? shot.label : "Screenshot"}</span>
    </div>
  );
}

function TitleBar({ filename }: { filename: string }) {
  return (
    <div className={styles.titlebar}>
      <span className={styles.dots} aria-hidden="true">
        <i className={styles.red} />
        <i className={styles.yellow} />
        <i className={styles.green} />
      </span>
      <span className={styles.filename}>{filename}</span>
    </div>
  );
}

function Credit({ credit }: { credit: NonNullable<CaseStudyContent["credit"]> }) {
  const ref = useReveal<HTMLElement>();

  return (
    <aside ref={ref} className={`reveal ${styles.credit}`}>
      <h2>{credit.heading}</h2>
      {credit.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
    </aside>
  );
}

function ProseSection({ section }: { section: CaseSection }) {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="reveal">
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
      {section.bullets ? (
        <ul>
          {section.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.steps ? (
        <ol>
          {section.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}. </strong>
              {step.text}
            </li>
          ))}
        </ol>
      ) : null}
      {section.shots ? (
        <div className={section.shotsLayout === "stack" ? `${styles.shots} ${styles.stack}` : styles.shots}>
          {section.shots.map((shot) => (
            <Frame key={shot.label} shot={shot} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export function CaseStudy({ study }: { study: CaseStudyContent }) {
  return (
    <article className="wrap">
      <p className={styles.crumb}>
        <Link to="/#work">← Back to the work</Link>
        {" · "}
        <span>{study.filename}</span>
      </p>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>{study.eyebrow}</p>
        <h1>{study.title}</h1>
        <p className={styles.deck}>{study.deck}</p>
        <ul className={styles.meta}>
          {study.meta.map((item) => (
            <li key={item.text}>
              {item.href ? (
                <a href={item.href} rel="noopener noreferrer">
                  {item.text} ↗
                </a>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
        <div className={styles.window}>
          <TitleBar filename={study.hero.filename} />
          <div className={styles.shotWrap}>
            <Frame shot={study.hero} priority />
          </div>
        </div>
      </header>
      <div className={styles.prose}>
        {study.sections.map((section) => (
          <ProseSection key={section.heading} section={section} />
        ))}
        {study.credit ? <Credit credit={study.credit} /> : null}
      </div>
      <p className={styles.footerLinks}>
        <Link to="/#work">← Back to the work</Link>
        {" · "}
        <a href={study.liveHref} rel="noopener noreferrer">
          {study.liveLabel} ↗
        </a>
      </p>
    </article>
  );
}
