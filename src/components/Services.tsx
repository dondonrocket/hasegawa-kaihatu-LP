import styles from "./Services.module.css";

type Service = {
  icon: "website" | "application" | "consulting";
  glow: string;
  title: string;
  tagline: string;
  taglineColor: string;
  description: string;
  points: { color: "lime" | "sky"; text: string }[];
};

const SERVICES: Service[] = [
  {
    icon: "website",
    glow: "radial-gradient(circle at 35% 30%,#eafff2,#9bd64744)",
    title: "HP制作",
    tagline: "WEBSITE",
    taglineColor: "var(--color-lime-dark)",
    description:
      "見て伝わり、成果につながるホームページを。ブランディングからSEO・スマホ最適化まで、目的に合わせて設計します。",
    points: [
      { color: "lime", text: "コーポレート／サービスサイト" },
      { color: "lime", text: "レスポンシブ・高速表示" },
      { color: "lime", text: "更新しやすいCMS構築" },
    ],
  },
  {
    icon: "application",
    glow: "radial-gradient(circle at 35% 30%,#e6f7fb,#6fcfeb44)",
    title: "アプリ開発",
    tagline: "APPLICATION",
    taglineColor: "var(--color-sky-text)",
    description:
      "業務を変えるWeb・スマホアプリを。要件定義から実装・保守まで一貫し、現場で本当に使われる仕組みをつくります。",
    points: [
      { color: "sky", text: "業務システム・社内ツール" },
      { color: "sky", text: "iOS／Android アプリ" },
      { color: "sky", text: "既存システムとの連携・自動化" },
    ],
  },
  {
    icon: "consulting",
    glow: "radial-gradient(circle at 35% 30%,#f0fff6,#9bd64733,#6fcfeb33)",
    title: "DX伴走支援",
    tagline: "CONSULTING",
    taglineColor: "var(--color-lime-text)",
    description:
      "「何から始めれば」に伴走します。現状分析と優先順位づけで、無理のないデジタル化の一歩目を一緒に設計します。",
    points: [
      { color: "lime", text: "業務課題のヒアリング・整理" },
      { color: "sky", text: "ツール選定・導入支援" },
      { color: "lime", text: "公開後の運用・改善サポート" },
    ],
  },
];

function ServiceIcon({ icon }: { icon: Service["icon"] }) {
  if (icon === "website") {
    return (
      <div className={styles.icon}>
        <div className={`${styles.iconSquare} ${styles.iconSquareFront}`} />
        <div className={`${styles.iconSquare} ${styles.iconSquareBack}`} />
      </div>
    );
  }
  if (icon === "application") {
    return (
      <div className={styles.icon}>
        <div className={`${styles.iconBar} ${styles.iconBarFront}`} />
        <div className={`${styles.iconBar} ${styles.iconBarBack}`} />
      </div>
    );
  }
  return (
    <div className={styles.icon}>
      <div className={`${styles.iconCircle} ${styles.iconCircleLime}`} />
      <div className={`${styles.iconCircle} ${styles.iconCircleSky}`} />
      <div className={styles.iconCircleCenter} />
    </div>
  );
}

export default function Services() {
  return (
    <section id="service" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <div className={styles.label}>Service</div>
          <h2 className={styles.h2}>私たちにできること</h2>
          <p className={styles.lead}>
            課題の整理から、設計・開発・運用まで。事業に寄り添って伴走します。
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <div className={styles.card} key={service.title}>
              <div
                className={styles.glow}
                style={{ background: service.glow }}
              />
              <ServiceIcon icon={service.icon} />
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <div
                className={styles.cardTagline}
                style={{ color: service.taglineColor }}
              >
                {service.tagline}
              </div>
              <p className={styles.cardDescription}>{service.description}</p>
              <ul className={styles.list}>
                {service.points.map((point) => (
                  <li className={styles.listItem} key={point.text}>
                    <span
                      className={`${styles.dot} ${
                        point.color === "lime" ? styles.dotLime : styles.dotSky
                      }`}
                    />
                    {point.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
