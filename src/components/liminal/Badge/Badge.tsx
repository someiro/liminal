import styles from "./badge.module.css";

type BadgeProps = {
  intention?: "primary" | "secondary" | "shade" | "negative" | "notice";
  label?: string;
};

const Badge = ({ intention = "primary", label = "label" }: BadgeProps) => {
  return (
    <span className={`${styles.badge} ${styles[intention]}`}>
      {label}
    </span>
  );
};

export default Badge;
