import s from "./Modal.module.css"

export const Modal = ({ photo, onClose }) => {

  window.addEventListener("keydown", onEcsPress)
  
  function onEcsPress(event) {
    if (event.code === "Escape") {
      onClose()
    }
  }

  const onOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={s.overlay} onClick={onOverlayClick}>
      <div className={s.modal}>
        <img src={photo} alt=""/>
      </div>
    </div>
  );
};