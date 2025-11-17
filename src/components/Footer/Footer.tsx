import { CONTACT_LIST } from "@/data/contacts";
import styles from "./Footer.module.scss";

export function Footer() {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <a href="#top" aria-label="NexHome" className={styles.logo}>
            NexHome
          </a>
          <p>Лендинг в разработке. Данные о компании — заглушки.</p>
        </div>
        <ul className={styles.contactList}>
          {CONTACT_LIST.map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <a href={item.href}>{item.value}</a>
            </li>
          ))}
        </ul>
        <div className={styles.meta}>
          <small>© {new Date().getFullYear()} NexHome</small>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}


