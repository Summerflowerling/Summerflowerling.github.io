import { site } from "../content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <div className="wrap">
      <footer className={styles.foot}>
        <span>© {site.name}</span>
        <span className={styles.links}>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={site.github} rel="noopener noreferrer">
            GitHub
          </a>
        </span>
      </footer>
    </div>
  );
}
