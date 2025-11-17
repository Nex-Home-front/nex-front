import { CONTACT_DETAILS } from "@/data/contacts";
import styles from "./Header.module.scss";

const NAV_ITEMS = [
  { label: "Главная", href: "#main" },
  { label: "Услуги", href: "#services" },
  { label: "О нас", href: "#about" },
  { label: "Локации", href: "#locations" },
  { label: "Контакты", href: "#contacts" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="#top" aria-label="NexHome">
          NexHome
        </a>
        <nav className={styles.nav} aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} className={styles.navLink} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className={styles.callButton} href={CONTACT_DETAILS.phone.href}>
          {CONTACT_DETAILS.phone.value}
        </a>
      </div>
    </header>
  );
}

