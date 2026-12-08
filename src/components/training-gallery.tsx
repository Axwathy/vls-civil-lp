import Image from "next/image";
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
      <div className={`container ${styles.frame}`}>
        <div className={styles.viewport} tabIndex={0} role="region" aria-label="Photo gallery">
          {rows.map((row) => (
            <div className={styles.track} key={row[0][0]}>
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
                        sizes="(max-width: 340px) 152px, (max-width: 420px) 46vw, (max-width: 600px) 192px, (max-width: 820px) 160px, (max-width: 1400px) 20vw, 272px"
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
