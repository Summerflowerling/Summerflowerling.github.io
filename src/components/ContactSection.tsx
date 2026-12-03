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
          I’m based in Sydney, with full working rights in Australia, and I’m looking for front-end,
          full-stack or product engineering roles where I can ship a product end to end. I also like
          building features that use language models. Education is the field I know best. I also
          have experience in healthcare technology, and I’m open to roles in other industries. If
          you’d like to talk, email me.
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
