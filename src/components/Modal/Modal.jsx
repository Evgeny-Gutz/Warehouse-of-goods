import { useState, useEffect} from 'react';
import { createPortal } from 'react-dom';
import style from './Modal.module.css';

const Modal = ({ show, children, onClose }) => {
  const [modalRoot, setModalRoot] = useState(null);

  useEffect(() => {
    const div = document.createElement('div');
    setModalRoot(div);
    document.body.appendChild(div);

    return () => {
      document.body.removeChild(div);
      setModalRoot(null);
    };
  }, []);

  if (!show) return null;

  return createPortal(
    <div className={style["modal-overlay"]} onClick={onClose}>
      <div className={style["modal-content"]} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;
