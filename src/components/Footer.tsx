import Logomark from "./Logomark";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>
            <Logomark size={26} squareSize={18} blendMode="screen" />
            <div>
              <div className={styles.brandName}>長谷川開発</div>
              <div className={styles.brandEn}>Hasegawa Dev</div>
            </div>
          </div>
          <p className={styles.description}>
            DXで、企業と人に笑顔と驚きを。HP制作とアプリ開発で中小企業のデジタル化を支えます。
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.column}>
            <div className={styles.columnLabel}>Menu</div>
            <a href="#service" className={styles.columnLink}>
              サービス
            </a>
            <a href="#contact" className={styles.columnLink}>
              お問い合わせ
            </a>
          </div>
          <div className={styles.column}>
            <div className={styles.columnLabel}>Contact</div>
            <span className={styles.columnText}>hasegawakaihatu@gmail.com</span>
          </div>
        </div>
      </div>

      <div className={styles.copyright}>© 2026 Hasegawa Dev. All rights reserved.</div>
    </footer>
  );
}
