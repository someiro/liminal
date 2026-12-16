"use client";

import { useId } from "react";
import styles from "./radio.module.css";

type RadioContent = {
  label: string;
  value: string;
  checked?: boolean;
};

type RadioProps = {
  label?: string;
  contents: RadioContent[];
  disabled?: boolean;
  value?: string;
  name?: string;
  ariaLabel?: string;
  onChange?: (value: string) => void;
};

const Radio = ({
  label,
  contents,
  disabled = false,
  value,
  name,
  ariaLabel,
  onChange,
}: RadioProps) => {
  const generatedName = useId();
  const groupName = name ?? generatedName;
  return (
    <fieldset
      className={styles.container}
      disabled={disabled}
      aria-label={label ? undefined : ariaLabel}
    >
      {label && <legend className={styles.label}>{label}</legend>}

      <div className={styles.group}>
        {contents.map((item) => (
          <label
            key={item.value}
            className={`${styles.item} ${disabled ? styles.disabled : ""}`}
          >
            <input
              type="radio"
              className={styles.input}
              name={groupName}
              value={item.value}
              checked={value === undefined ? undefined : value === item.value}
              defaultChecked={value === undefined ? item.checked : undefined}
              onChange={() => onChange?.(item.value)}
            />

            <span className={styles.circle} aria-hidden="true">
              <span className={styles.dot} />
            </span>

            <span className={styles.text}>
              {item.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default Radio;