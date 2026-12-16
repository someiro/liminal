"use client";

import { useId } from "react";
import type { ChangeEventHandler } from "react";
import styles from "./text-area.module.css";

type TextAreaProps = {
  id?: string;
  label?: string;
  ariaLabel?: string;
  rows?: number;
  size?: "medium" | "large";
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  value?: string;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
};

const TextArea = ({
  id,
  label,
  ariaLabel,
  rows = 1,
  size = "medium",
  disabled = false,
  required = false,
  error = false,
  helperText = "",
  value = "",
  onChange,
}: TextAreaProps) => {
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

      <textarea
        id={inputId}
        disabled={disabled}
        required={required}
        value={value}
        onChange={onChange}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={error || undefined}
        aria-describedby={showHelperText ? helperTextId : undefined}
        className={`${styles.textarea} ${error ? styles.error : ""} ${styles[size]}`}
        rows={Math.max(1, Math.floor(rows))}
      />
      {showHelperText && (
        <p id={helperTextId} className={styles.sublabel} role="alert">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default TextArea;
