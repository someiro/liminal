import type { ReactNode } from "react";
import styles from "./modal.module.css";

type ModalProps = {
  open?: boolean;
  ariaLabel?: string;
  children?: ReactNode;
};

const Modal = ({ open = false, ariaLabel, children }: ModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
