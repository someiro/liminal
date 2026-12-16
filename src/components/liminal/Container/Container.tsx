import type { ReactNode } from "react";
import styles from "./container.module.css";

type ContainerProps = {
  maxWidth?: number;
  fullWidth?: boolean;
  children?: ReactNode;
  padding?: boolean;
};

const Container = ({
  maxWidth = 1000,
  fullWidth = false,
  children,
  padding = false,
}: ContainerProps) => {
  return (
    <div
      style={{
        maxWidth: fullWidth ? "100%" : `${maxWidth}px`,
      }}
      className={`${styles.container} ${padding ? styles.padding : ""}`}
    >
      {children}
    </div>
  );
};

export default Container;
