import { site } from "../content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`hero wrap ${styles.hero}`}>
      <p className={styles.eyebrow}>Software engineer · Sydney · Full working rights</p>
      <h1>I design and ship the tools I once needed myself.</h1>
      <p className={styles.lead}>
        I’m Yuling (Phoebe) Lin, a software engineer in Sydney with full working rights. I build and
        ship software for problems I have faced myself. I care most about tools for teachers and
        students. I founded Linka, a review tool I built for my own classes, now in production and
        piloted with students. Just before that I built BakesFriend, a recipe customisation app
        with a checked model pipeline. Earlier, at Auggie AI, I owned the admin portal for a
        healthcare SaaS used by 50+ dental clinics, and at MobileDrive I led the front end of a
        React Native infotainment app.
      </p>
      <p className={styles.open}>Open to front-end, full-stack and product engineering roles.</p>
      <p className={styles.meta}>
        <span>Sydney</span>
        <span>English · Mandarin · Japanese</span>
        <span>TypeScript, React, Next.js, Node.js, React Native, PostgreSQL</span>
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
