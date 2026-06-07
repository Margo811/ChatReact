import { useState } from "react";

const Modal = ({ closeModal, sendImage }) => {
  const [url, setUrl] = useState("");
  const [comment, setComment] = useState("");

  const handleSend = () => {
    if (!url.trim()) return;
    sendImage(url, comment);
    setUrl("");
    setComment("");
  };

  return (
    <div
      className="modal"
      onClick={closeModal}>
      <div
        className="modal__block"
        onClick={(e) =>
          e.stopPropagation()
        }>
        <h2 className="modal__block-title">
          Отправить картинку
        </h2>

        <div className="modal__block-inputs">
          <input
            type="text"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />

          <input
            type="text"
            placeholder="Комментарий"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <div className="modal__block-btns">
          <button onClick={closeModal}>
            отмена
          </button>

          <button onClick={handleSend}>
            отправить
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;