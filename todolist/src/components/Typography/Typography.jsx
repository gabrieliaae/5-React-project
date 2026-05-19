import styles from "./Typography.module.css";
function Typography({ children, fontSize, bold }) {
  return <div className={styles.text}>{children}</div>;
}

export default Typography;
