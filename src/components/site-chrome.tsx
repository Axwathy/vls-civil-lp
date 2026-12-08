"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "../content/civil-judge";
import styles from "./site-chrome.module.css";

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null);

  const links = site.navigation.map(({ label, href }) => (
    <li key={href}><a href={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</a></li>
  ));

  return (
    <header className={styles.header} id="top">
      <div className={`container ${styles.headerInner}`}>
        <a href="#top" className={styles.logo}>
          <Image src="/images/brand/logo.png" alt={site.name} width={72} height={72} preload />
        </a>
        <nav aria-label="Main navigation" className={styles.desktopNav}><ul>{links}</ul></nav>
        <a className={`button ${styles.headerCta}`} href="#enquiry">{site.cta}<span aria-hidden="true">↗</span></a>
        <details className={styles.mobileMenu} ref={menu} onKeyDown={(event) => {
          if (event.key === "Escape" && menu.current?.open) {
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          }
        }}>
          <summary aria-label="Toggle navigation"><span aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation"><ul>{links}</ul></nav>
        </details>
      </div>
    </header>
  );
}
