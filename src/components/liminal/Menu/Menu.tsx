"use client";

import { Children, useId, useState } from "react";
import type { ReactNode } from "react";
import { AiOutlineLeft } from "react-icons/ai";

import styles from "./menu.module.css";

type MenuProps = {
  children?: ReactNode;
};

const BottomMenu = ({ children }: MenuProps) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  return (
    <div
      className={styles.container}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div
        id={menuId}
        className={`${styles.menu} ${open ? styles.menuOpen : ""}`}
        role="group"
        aria-label="メニュー"
        aria-hidden={!open}
        inert={!open}
      >
        {Children.toArray(children).map((child, index) => (
          <div key={index} className={styles.menuItem}>
            {child}
          </div>
        ))}
      </div>

      <button
        type="button"
        className={styles.circleButton}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <span
          className={`${styles.icon} ${open ? styles.iconOpen : ""}`}
          aria-hidden="true"
        >
          <AiOutlineLeft />
        </span>
      </button>
    </div>
  );
};

export default BottomMenu;
