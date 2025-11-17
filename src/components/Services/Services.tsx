import styles from "./Services.module.scss";

const SERVICES = [
  {
    title: "Капитальный ремонт",
    description:
      "Полный цикл работ — от демонтажа и инженерных коммуникаций до приточной вентиляции и черновой отделки.",
    details: [
      "демонтаж и подготовка помещений",
      "инженерные сети и приточка",
      "стяжки, выравнивание стен, шумоизоляция",
    ],
  },
  {
    title: "Чистовая отделка",
    description:
      "Закрываем этап покрытия: укладка паркета и плитки, покраска стен, монтаж дверей и освещения.",
    details: [
      "паркеты, инженерная доска, ламинат",
      "покраска и декоративные покрытия",
      "двери, плинтусы, светильники",
    ],
  },
  {
    title: "Экспресс-обновление",
    description:
      "Быстрое наведение порядка в квартирах под аренду или продажу: освежающая отделка и точечные замены.",
    details: [
      "освежающая покраска и шпаклёвка",
      "замена напольных покрытий",
      "обновление санузлов и декора",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Что мы делаем</p>
        <h2>Услуги для ремонта любой сложности в Алании и Анталии</h2>
        <p>
          Подбираем команду и материалы под задачу: апартаменты у моря, виллы и
          коммерческие помещения. Согласуем сметы с управляющей компанией и
          заменим визуальные заглушки на реальные отчёты сразу после сдачи
          объекта.
        </p>
      </div>
      <div className={styles.cards}>
        {SERVICES.map((service) => (
          <article key={service.title} className={styles.card}>
            <div className={styles.iconPlaceholder} aria-hidden="true">
              {/* Заглушка под иконку */}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul>
              {service.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

