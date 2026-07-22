function Popup({ title, closePopup }) {
  return (
    <div>
      <div className="popup">
        <span>{title}</span>
        <div className="popup__btns">
          <button
            onClick={() => console.log("confirm button clicked.")}
            classNmae="popup__btn"
          >
            Confirm
          </button>
          <button
            onClick={() => closePopup()}
            className="popup__btn popup__btn--cancel"
          >
            Cancel
          </button>
        </div>
      </div>
      <div className="backdrop" onClick={() => closePopup()}></div>
    </div>
  );
}

export default Popup;
