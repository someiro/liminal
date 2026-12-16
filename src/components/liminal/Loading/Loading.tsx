import styles from "./loading.module.css";

type LoadingProps = {
  size?: number;
};

const Loading = ({ size = 42 }: LoadingProps) => {
  return (
    <div
      className={styles.loading}
      role="status"
      aria-label="読み込み中"
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      <div className={styles.spinner} aria-hidden="true" />
    </div>
  );
};

export default Loading;