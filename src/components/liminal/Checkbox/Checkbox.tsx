"use client";

import styles from "./checkbox.module.css";

type CheckboxProps = {
  checked?: boolean;
  disabled?: boolean;
  label?: string;
  ariaLabel?: string;
  onChange?: (checked: boolean) => void;
};

const Checkbox = ({
  checked,
  disabled = false,
  label,
  ariaLabel,
  onChange,
}: CheckboxProps) => {
  return (
    <label
      className={`${styles.container} ${disabled ? styles.disabled : ""}`}
    >
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        disabled={disabled}
        aria-label={label ? undefined : ariaLabel}
        onChange={(event) => onChange?.(event.target.checked)}
      />

      <div
        className={styles.checkbox}
        aria-hidden="true"
      >
        <span className={styles.checkmark}>✓</span>
      </div>

      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};

export default Checkbox;
