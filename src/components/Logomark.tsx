import styles from "./Logomark.module.css";

type LogomarkProps = {
  size: number;
  squareSize: number;
  blendMode: "multiply" | "screen";
};

export default function Logomark({ size, squareSize, blendMode }: LogomarkProps) {
  return (
    <div className={styles.wrap} style={{ width: size, height: size }}>
      <span
        className={styles.squareLime}
        style={{ width: squareSize, height: squareSize }}
      />
      <span
        className={styles.squareSky}
        style={{ width: squareSize, height: squareSize, mixBlendMode: blendMode }}
      />
    </div>
  );
}
