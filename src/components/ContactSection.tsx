import { site } from "../content/site";
import { useReveal } from "../hooks/useReveal";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={`wrap reveal ${styles.section}`} id="contact">
      <div className={styles.box}>
        <h2>Let’s talk.</h2>
        <p>
          I’m based in Sydney, and I’m looking for software roles where I can ship a product end to
          end, whether in front-end, full-stack, product engineering or language-model work.
          Education is the area I know best, then health, and I’m open to other fields where my
          skills fit. If you’d like to talk, email me.
        </p>
        <a className={styles.mail} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <div className={styles.actions}>
          <a className="button" href={site.cvPath} download>
            Download CV
          </a>
        </div>
        <ul className={styles.social}>
          <li>
            <a href={site.linkedin} rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.github} rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
