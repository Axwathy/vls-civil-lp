import Image from "next/image";
import { site } from "../content/civil-judge";
import styles from "./site-chrome.module.css";

export function PhoneLinks() {
  return (
    <>
      <a href={site.phones[0].href}>{site.phones[0].label}</a>
      {" or "}
      <a href={site.phones[1].href}>{site.phones[1].label}</a>
    </>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerBrand}>
          <Image src="/images/brand/logo.png" alt="" width={78} height={78} />
          <div>
            <strong>{site.name}</strong>
            <address>{site.address}</address>
          </div>
        </div>
        <div className={styles.footerLinks}>
          <nav aria-label="Academy links">
            <ul>{site.footer.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </nav>

        </div>
        <p className={styles.footerPhones}><PhoneLinks /></p>
      </div>
      <div className={`container ${styles.footerBottom}`}>
        <p className={styles.footerCopyright}>{site.copyright}</p>
        <a href={site.privacy}>Privacy Policy</a>
      </div>
    </footer>
  );
}
