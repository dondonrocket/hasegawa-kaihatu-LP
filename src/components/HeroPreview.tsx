import styles from "./HeroPreview.module.css";

const MINI_CARDS = [
  "linear-gradient(135deg,#9bd647,#7cb518)",
  "linear-gradient(135deg,#6fcfeb,#38a6c4)",
  "linear-gradient(135deg,#9bd647,#6fcfeb)",
];

export default function HeroPreview() {
  return (
    <div className={styles.scene}>
      <div className={styles.inner}>
        <div className={styles.panelBack} />
        <div className={styles.panelMid} />

        <div className={styles.previewCard}>
          <div className={styles.browserBar}>
            <span className={styles.dot} style={{ background: "#ff8f8f" }} />
            <span className={styles.dot} style={{ background: "#ffd36f" }} />
            <span className={styles.dot} style={{ background: "#9bd647" }} />
            <div className={styles.addressBar}>
              <span className={styles.addressIcon} />
              <span className={styles.addressText}>hasegawa.dev</span>
            </div>
          </div>

          <div className={styles.miniHeader}>
            <div className={styles.miniBrand}>
              <span className={styles.miniLogo}>
                <span className={styles.miniLogoLime} />
                <span className={styles.miniLogoSky} />
              </span>
              <span className={styles.miniBrandText}>長谷川開発</span>
            </div>
            <div className={styles.miniNav}>
              <span className={styles.miniNavDot} />
              <span className={styles.miniNavDot} />
              <span className={styles.miniNavCta} />
            </div>
          </div>

          <div className={styles.miniHero}>
            <div className={styles.miniHeroBlock} />
            <div className={styles.miniHeroCard} />
            <div className={styles.miniHeroLabel}>Digital Transformation</div>
            <div className={styles.miniHeroHeading}>
              DXで、企業と人に
              <br />
              笑顔と驚きを。
            </div>
            <div className={styles.miniHeroCtas}>
              <span className={styles.miniCtaPrimary}>無料で相談</span>
              <span className={styles.miniCtaSecondary}>サービス</span>
            </div>
          </div>

          <div className={styles.miniCardsRow}>
            {MINI_CARDS.map((gradient, i) => (
              <div className={styles.miniCard} key={i}>
                <div className={styles.miniCardIcon} style={{ background: gradient }} />
                <div className={styles.miniCardLine1} />
                <div className={styles.miniCardLine2} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.chipLime}>HP制作</div>
        <div className={styles.chipSky}>アプリ開発</div>
      </div>
    </div>
  );
}
