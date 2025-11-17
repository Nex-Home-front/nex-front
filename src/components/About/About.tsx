import styles from "./About.module.scss";

const HIGHLIGHTS = [
  {
    title: "Команда",
    text: "Архитекторы, прорабы, мастера по паркету, покраске и монтажу приточных систем.",
  },
  {
    title: "Подход",
    text: "Начинаем с обследования объекта, технических условий и бюджета, чтобы заранее снять риски.",
  },
  {
    title: "Процесс",
    text: "Поэтапные отчёты, фотофиксация и общий чат с командой — контролируете ход ремонта в режиме онлайн.",
  },
];

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>О студии</p>
        <h2>Ремонтируем квартиры и коммерцию без лишних простоев</h2>
        <p>
          NexHome закрывает весь цикл отделочных работ: приточная вентиляция,
          электрика, сантехника, укладка паркета и покраска. Берём на себя
          закупки, логистику и коммуникацию с управляющими компаниями —
          особенно это важно для объектов в Турции, где действуют местные
          регламенты.
        </p>
        <div className={styles.highlights}>
          {HIGHLIGHTS.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className={styles.gallery} role="img" aria-label="Заглушки для фотографий студии">
        <div className={styles.placeholderLarge}>
          <span>Фото студии</span>
        </div>
        <div className={styles.placeholderSmall}>
          <span>Команда</span>
        </div>
      </div>
    </section>
  );
}


