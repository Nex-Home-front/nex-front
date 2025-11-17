import styles from "./Locations.module.scss";

const AREAS = [
  {
    city: "Алания",
    description:
      "Ремонтируем апартаменты в Махмутларе, Кестеле и Оба: приточная вентиляция, шумоизоляция от жары, подбор влагоустойчивых материалов и контроль подрядчиков на площадке.",
    services: [
      "ремонт квартир в Алании под ключ",
      "согласование смет с управляющей компанией",
      "комплектация сантехники и кухонь из Турции и ЕС",
    ],
  },
  {
    city: "Анталия",
    description:
      "Работаем с новостройками в Коньяалты и Ларе. Берём на себя капитальные работы, укладку паркета/плитки, покраску и ввод в эксплуатацию квартир для ПМЖ или аренды.",
    services: [
      "капитальный ремонт в Анталии",
      "адаптация инженерии под климат Средиземноморья",
      "постоянные отчёты с фото и видео строек",
    ],
  },
];

export function Locations() {
  return (
    <section id="locations" className={styles.locations}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>География</p>
        <h2>NexHome — про ремонт в Алании и Анталии</h2>
        <p>
          На месте у нас есть инженеры, русскоязычные прорабы и мастера по
          отделке. Закрываем проекты для инвестиций, аренды и личного проживания
          на всём побережье от Махмутлара до Коньяалты.
        </p>
      </div>
      <div className={styles.cards}>
        {AREAS.map((area) => (
          <article key={area.city} className={styles.card}>
            <h3>{area.city}</h3>
            <p>{area.description}</p>
            <ul>
              {area.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}


