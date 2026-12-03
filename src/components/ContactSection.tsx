import { site } from "../content/site";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  return (
    <section className={`wrap ${styles.section}`} id="contact">
      <div className={styles.box}>
        <h2>Let’s talk.</h2>
        <p>
          I’m based in Norwest, NSW, and I’m open to software engineering roles — especially
          building AI products, or working in edtech. If something here resonates, I’d like to
          hear from you.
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
