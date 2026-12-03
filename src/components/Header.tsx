import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { navItems, site } from "../content/site";
import styles from "./Header.module.css";

export function Header() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={stuck ? `${styles.header} ${styles.stuck}` : styles.header}>
      <div className={`wrap ${styles.nav}`}>
        <Link className={styles.logo} to="/">
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className={styles.links}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a className="button" href={site.cvPath} download>
                Download CV
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
