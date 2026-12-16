"use client";

import { useId } from "react";
import styles from "./switch.module.css";

type SwitchProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  ariaLabel?: string;
};

const Switch = ({
  checked = false,
  onChange,
  disabled = false,
  label,
  ariaLabel,
}: SwitchProps) => {
  const labelId = useId();

  return (
    <div className={`${styles.wrapper} ${disabled ? styles.disabled : ""}`}>
      <button
        type="button"
        disabled={disabled}
        role="switch"
        aria-checked={checked}
        aria-labelledby={label ? labelId : undefined}
        aria-label={!label ? ariaLabel : undefined}
        className={`${styles.switch} ${checked ? styles.checked : ""}`}
        onClick={() => onChange?.(!checked)}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>

      {label && (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      )}
    </div>
  );
};

export default Switch;