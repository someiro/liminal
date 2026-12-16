"use client";

import { useId } from "react";
import type { ChangeEventHandler } from "react";
import styles from "./text-field.module.css";

type TextFieldProps = {
  id?: string;
  label?: string;
  ariaLabel?: string;
  size?: "medium" | "large";
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
};

const TextField = ({
  id,
  label,
  ariaLabel,
  size = "medium",
  disabled = false,
  required = false,
  error = false,
  helperText = "",
  value = "",
  onChange,
}: TextFieldProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperTextId = `${inputId}-helper-text`;
  const showHelperText = error && helperText.length > 0;

  return (
    <div className={styles.Input}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label} {required && <span aria-hidden="true">*</span>}
        </label>
      )}

      <input
        id={inputId}
        type="text"
        disabled={disabled}
        required={required}
        value={value}
        onChange={onChange}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={error || undefined}
        aria-describedby={showHelperText ? helperTextId : undefined}
        className={`${styles.input} ${error ? styles.error : ""} ${styles[size]}`}
      />
      {showHelperText && (
        <p id={helperTextId} className={styles.sublabel} role="alert">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default TextField;
