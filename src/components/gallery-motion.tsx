"use client";

import { useState } from "react";
import styles from "./training-gallery.module.css";

export function GalleryMotion() {
  const [paused, setPaused] = useState(false);

  return (
    <button type="button" className={styles.motion} aria-label="Pause gallery movement" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        {paused ? <path d="m8 5 11 7-11 7z" /> : <path d="M7 5h3v14H7zm7 0h3v14h-3z" />}
      </svg>
    </button>
  );
}
