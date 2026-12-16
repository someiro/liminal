import type { ReactNode } from "react";
import styles from "./text.module.css";

type TextProps = {
  size?: "xs" | "s" | "r" | "xr" | "l" | "xl";
  weight?: "normal" | "bold";
  children?: ReactNode;
};

const Text = ({
  size = "r",
  weight = "normal",
  children,
}: TextProps) => {
  return (
    <p
      style={{ whiteSpace: "pre-wrap" }}
      className={`${styles[size]} ${styles[weight]}`}
    >
      {children}
    </p>
  );
};

export default Text;
