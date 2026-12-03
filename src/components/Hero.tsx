import { site } from "../content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={`hero wrap ${styles.hero}`}>
      <p className={styles.eyebrow}>Software engineer · Sydney</p>
      <h1>I design and ship the tools I once needed myself.</h1>
      <p className={styles.lead}>
        I’m Yuling (Phoebe) Lin, a software engineer in Sydney. I take problems I have lived with
        and turn them into products people can use. Education is the field I care about most. I
        founded Linka, a review tool I built for my own classes, now in production and piloted with
        students. Just before that I built BakesFriend, because I wanted to bake a gluten-free
        banana cake again and only remembered its texture. Earlier I owned the admin portal of a
        healthcare SaaS used by 50+ dental clinics, and led the front-end of a React Native
        infotainment app at MobileDrive.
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
