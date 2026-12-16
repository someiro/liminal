"use client";

import type { MouseEventHandler, ReactNode } from "react";
import styles from "./button.module.css";

type ButtonProps = {
  disabled?: boolean;
  size?: "small" | "large";
  variant?: "outlined" | "filled" | "text";
  intention?: "primary" | "secondary" | "shade" | "negative";
  children?: ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

const Button = ({
  disabled = false,
  size = "large",
  variant = "outlined",
  intention = "shade",
  children = "button",
  type,
  onClick,
}: ButtonProps) => {
  return (
    <button
      disabled={disabled}
      className={`${styles.button} ${styles[size]} ${styles[variant]} ${styles[intention]}`}
      type={type}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
