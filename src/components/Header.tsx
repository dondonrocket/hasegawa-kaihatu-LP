import Logomark from "./Logomark";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a href="#top" className={styles.brand}>
        <Logomark size={28} squareSize={19} blendMode="multiply" />
        <div>
          <div className={styles.brandName}>長谷川開発</div>
          <div className={styles.brandEn}>Hasegawa Dev</div>
        </div>
      </a>
      <nav className={styles.nav}>
        <a href="#service">サービス</a>
        <a href="#contact" className={styles.navCta}>
          お問い合わせ
        </a>
      </nav>
    </header>
  );
}
