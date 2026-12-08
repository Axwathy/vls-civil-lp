import Image from "next/image";
import type { CSSProperties } from "react";
import { GalleryMotion } from "./gallery-motion";
import styles from "./training-gallery.module.css";

const rows = [
  [
    ["classroom-1", "Students facing the classroom display during a lesson"],
    ["classroom-2", "An instructor points to a diagram on service of summons"],
    ["classroom-4", "The VLS academy reception and feature wall"],
    ["classroom-5", "The VLS Law Academy emblem on the academy wall"],
    ["classroom-6", "A classroom of students listening to an instructor"],
    ["classroom-7", "An instructor discussing civil procedure with students"],
  ],
  [
    ["session-9235", "Students writing and comparing notes during class"],
    ["session-9237", "An instructor speaking to a seated class"],
    ["session-9240", "Students working through material at their desks"],
    ["session-9242", "An instructor presenting on immovable property suits"],
    ["session-9238", "An instructor beside a slide on civil procedure rules"],
  ],
];

export function TrainingGallery() {
  return (
    <section className={styles.gallery} aria-label="VLS Law Academy training photographs">
      <div className={styles.frame}>
        <div className={styles.viewport} tabIndex={0} role="region" aria-label="Photo gallery">
          {rows.map((row) => (
            <div className={styles.track} key={row[0][0]} style={{ "--tile-count": row.length } as CSSProperties}>
              {[false, true].map((copy) => (
                <ul key={String(copy)} className={copy ? `${styles.row} ${styles.copy}` : styles.row} aria-hidden={copy || undefined}>
                  {row.map(([file, alt]) => (
                    <li key={file} className={styles.photo}>
                      <Image
                        src={`/images/gallery/${file}.webp`}
                        alt={copy ? "" : alt}
                        fill
                        loading="eager"
                        fetchPriority="low"
                        sizes="(min-width: 960px) max(22vw, clamp(22rem, min(50vw, 74svh), 55rem)), clamp(14rem, 60vw, 24rem)"
                        className={file === "classroom-1" ? styles.portrait : undefined}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
        <GalleryMotion />
      </div>
    </section>
  );
}
