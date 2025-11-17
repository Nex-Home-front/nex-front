import { CONTACT_DETAILS } from "@/data/contacts";
import styles from "./Hero.module.scss";

export function Hero() {
  return (
    <section id="main" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.badge}>Ремонт и отделка в Турции</p>
        <h1>
          Берём на себя весь цикл ремонта в Алании и Анталии — инженерия,
          приточка, паркет и покраска.
        </h1>
        <p className={styles.subtitle}>
          Команда NexHome ведёт проекты в Махмутларе, Ларе и Коньяалты:
          выполняем замеры, готовим сметы, подбираем материалы под морской
          климат, делаем чистовую отделку и сдаём объект под аренду или ПМЖ.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#services">
            Услуги и смета
          </a>
          <a className={styles.secondary} href={CONTACT_DETAILS.email.href}>
            {CONTACT_DETAILS.email.value}
          </a>
        </div>
        <ul className={styles.stats}>
          <li>
            <strong>120+</strong>
            <span>завершённых проектов</span>
          </li>
          <li>
            <strong>15</strong>
            <span>лет совокупного опыта</span>
          </li>
          <li>
            <strong>4.9</strong>
            <span>средняя оценка клиентов</span>
          </li>
        </ul>
      </div>
      <div
        className={styles.visual}
        role="img"
        aria-label="Заглушка для визуализации"
      >
        <div className={styles.placeholder}>
          <span>Процесс ремонта</span>
        </div>
      </div>
    </section>
  );
}

