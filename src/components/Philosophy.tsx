import styles from "./Philosophy.module.css";

export default function Philosophy() {
  return (
    <section className={styles.section}>
      <div className={styles.label}>Our Philosophy</div>
      <p className={styles.copy}>
        技術は、誰かの毎日をやさしくするためにある。
        <br />
        私たちは<span className={styles.limeText}>DX</span>
        を通じて、企業とそこで働く人に、
        <br />
        <span className={styles.skyText}>笑顔</span>と
        <span className={styles.limeText}>驚き</span>を届けます。
      </p>
    </section>
  );
}
