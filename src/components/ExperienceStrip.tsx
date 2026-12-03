import { backgroundRoles, engineeringRoles } from "../content/work";
import styles from "./ExperienceStrip.module.css";

function RoleList({ roles }: { roles: readonly { role: string; org: string; when: string }[] }) {
  return (
    <ol>
      {roles.map((item) => (
        <li key={item.role}>
          <span className={styles.role}>{item.role}</span>
          <span className={styles.org}>{item.org}</span>
          <span className={styles.when}>{item.when}</span>
        </li>
      ))}
    </ol>
  );
}

export function ExperienceStrip() {
  return (
    <section className={`wrap ${styles.section}`} id="experience">
      <div className={styles.head}>
        <h2>Experience, in brief</h2>
        <p>Newest first</p>
      </div>
      <div className={styles.strip}>
        <RoleList roles={engineeringRoles} />
        <p className={styles.label}>Background</p>
        <RoleList roles={backgroundRoles} />
      </div>
    </section>
  );
}
