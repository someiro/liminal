"use client";

import { useId } from "react";
import styles from "./select.module.css";

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
};

const Select = ({
  label,
  value,
  onChange,
  options,
  disabled = false,
  id,
  ariaLabel,
}: SelectProps) => {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label} htmlFor={selectId}>
          {label}
        </label>
      )}

      <div className={styles.selectContainer}>
        <select
          id={selectId}
          className={styles.button}
          value={value}
          disabled={disabled}
          aria-label={label ? undefined : ariaLabel ?? "選択"}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="" disabled>
            選択してください
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className={styles.arrow} aria-hidden="true">
          ▼
        </span>
      </div>
    </div>
  );
};

export default Select;

export type { SelectOption };