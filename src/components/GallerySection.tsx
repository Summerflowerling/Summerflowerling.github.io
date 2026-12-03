import { useEffect, useId, useRef, useState } from "react";
import { paintings } from "../content/paintings";
import { useReveal } from "../hooks/useReveal";
import styles from "./GallerySection.module.css";

export function GallerySection() {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const painting = active === null ? null : paintings[active];
  const sectionRef = useReveal<HTMLElement>();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  function step(delta: number) {
    setActive((current) => {
      if (current === null) return current;
      return (current + delta + paintings.length) % paintings.length;
    });
  }

  return (
    <section ref={sectionRef} className={`wrap reveal ${styles.section}`} id="gallery">
      <div className={styles.head}>
        <h2>On the side, I paint</h2>
        <p>watercolour</p>
      </div>
      <p className={styles.note}>
        A small watercolour practice sits alongside the engineering work.
      </p>
      <div className={styles.grid}>
        {paintings.map((item, index) => (
          <figure className={styles.frame} key={item.id}>
            <button type="button" onClick={() => setActive(index)}>
              <img
                src={item.thumb}
                alt={item.alt}
                className={item.fit === "contain" ? styles.contain : undefined}
                width={item.thumbWidth}
                height={item.thumbHeight}
                loading="lazy"
              />
            </button>
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setActive(null);
        }}
      >
        {painting ? (
          <>
            <div className={styles.dialogBar}>
              <p id={titleId}>{painting.title}</p>
              <div className={styles.dialogNav}>
                <button type="button" onClick={() => step(-1)}>
                  Previous
                </button>
                <button type="button" onClick={() => step(1)}>
                  Next
                </button>
                <button type="button" onClick={() => setActive(null)}>
                  Close
                </button>
              </div>
            </div>
            <img
              src={painting.full}
              alt={painting.alt}
              width={painting.fullWidth}
              height={painting.fullHeight}
            />
          </>
        ) : null}
      </dialog>
    </section>
  );
}
