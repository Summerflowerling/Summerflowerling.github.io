import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { routeSeo } from "../content/seo";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <Seo meta={routeSeo.notFound} />
      <h1>This page is not here.</h1>
      <p>The address does not match a page on this site.</p>
      <p>
        <Link to="/">← Back home</Link>
      </p>
    </div>
  );
}
