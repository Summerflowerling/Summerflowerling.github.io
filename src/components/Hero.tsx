import { site } from "../content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`hero wrap ${styles.hero}`}>
      <p className={styles.eyebrow}>AI product builder · software engineer · Sydney</p>
      <h1>I build AI products, with a particular love of edtech.</h1>
      <p className={styles.lead}>
        I’m Yuling (Phoebe) Lin, a full-stack software engineer in Sydney. I love building AI
        products end to end, from the interface to a validated model pipeline, and education is
        the work I care about most. I’m the founder of Linka, an AI review tool for private
        English teachers, now deployed to production and piloted with students. Just before that I
        built BakesFriend, an AI recipe customisation platform of my own.
      </p>
      <p className={styles.meta}>
        <span>Sydney</span>
        <span>English · Mandarin · Japanese</span>
        <span>TypeScript, React, Next.js, Node.js</span>
      </p>
      <div className={styles.actions}>
        <a className="button" href={site.cvPath} download>
          Download CV
        </a>
        <a className="button secondary" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
      <div className={`${styles.slot} ${styles.hello}`} aria-hidden="true">
        <span className={styles.sticker}>hello.txt</span>
      </div>
      <div className={`${styles.slot} ${styles.star}`} aria-hidden="true">
        <span className={styles.sticker}>★</span>
      </div>
    </section>
  );
}
