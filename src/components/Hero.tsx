import HeroPreview from "./HeroPreview";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.grid} />

      <HeroPreview />

      <div className={styles.textBlock}>
        <div className={styles.label}>Digital Transformation</div>
        <h1 className={styles.heading}>
          DXで、企業と
          <br />
          人に<span className={styles.limeText}>笑顔</span>と
          <span className={styles.skyText}>驚き</span>を。
        </h1>
        <p className={styles.body}>
          HP制作とアプリ開発で、中小企業のデジタル化を一歩先へ。技術で、事業に確かな手応えを。
        </p>
        <div className={styles.ctas}>
          <a href="#contact" className={styles.ctaPrimary}>
            無料で相談する
          </a>
          <a href="#service" className={styles.ctaSecondary}>
            サービスを見る
          </a>
        </div>
      </div>
    </section>
  );
}
