import type { ReactNode } from "react";
import styles from "./header.module.css";

type HeaderProps = {
  maxWidth?: number;

  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  fixed?: boolean;
};

const Header = ({
  maxWidth = 1200,
  left,
  center,
  right,
  fixed = false,
}: HeaderProps) => {
  return (
    <>
      <header
        className={`${styles.header} ${fixed ? styles.fixed : ""}`}
      >
        <div
          className={styles.inner}
          style={{
            maxWidth: `${maxWidth}px`,
          }}
        >
          <div className={styles.left}>{left}</div>
          <div className={styles.center}>{center}</div>
          <div className={styles.right}>{right}</div>
        </div>
      </header>

      {fixed && <div aria-hidden="true" style={{ height: "64px" }} />}
    </>
  );
};

export default Header;