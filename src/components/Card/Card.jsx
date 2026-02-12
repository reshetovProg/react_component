import styles from "./Card.module.css";

export default function Card({ card }) {
  return (
    <div className={styles.box}>
      <div className={styles.title}>{card.title}</div>
      <div className={styles.subtitle}>{card.subtitle}</div>
    </div>
  );
}
