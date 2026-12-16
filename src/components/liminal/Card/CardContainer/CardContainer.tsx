import type { ReactNode } from "react";
import styles from "./card-container.module.css";

type CardContainerProps = {
  maxWidth?: number;
  fullWidth?: boolean;
  children?: ReactNode;
  padding?: boolean;
};

const CardContainer = ({
  maxWidth = 1000,
  fullWidth = false,
  children,
  padding = false,
}: CardContainerProps) => {
  return (
    <div
      className={`${styles.container} ${padding ? styles.padding : ""}`}
      style={{
        maxWidth: fullWidth ? "100%" : `${maxWidth}px`,
      }}
    >
      {children}
    </div>
  );
};

export default CardContainer;