import { useState } from "react";

const ChatCard1 = ({
  name,
  avatar,
  messages,
  openModalHandler,
  sendMessage,  
  chatKey,
}) => {
  const [text, setText] = useState("");

  const isEmpty = text.trim() === "";
  const handleSend = () => {
    if (isEmpty) return;
    const message = {
      text,
      time: new Date().toLocaleTimeString().slice(0, 5),
      my: true,
    };
    sendMessage(chatKey, message);
    setText("");
  };

  return (
    <header className="header">
      <div className="header__content">
        <div className="header__content-avatar">
          <img src={avatar} alt="" />
        </div>

        <div className="header__content-info">
          <p className="header__content-name">
            {name}
          </p>

          <span className="header__content-status">
            Онлайн
          </span>
        </div>
      </div>

      <main className="main">
        <section className="main__content">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`main__content-message ${
                msg.my
                  ? "main__content-message--my"
                  : ""
              }`}
            >
              {msg.imageUrl && (
                <img
                  src={msg.imageUrl}
                  alt=""
                  style={{maxWidth: "200px", display: "block"}}
                />
              )}
              <p className="main__content-text">
                {msg.text && msg.text}
              </p>

              <span className="main__content-time">
                {msg.time}
              </span>
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div className="footer__content">
          <input
            type="text"
            className="footer__content-input"
            placeholder="Написать сообщение..."
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />


          <button
            className="footer__content-button"
            onClick={isEmpty ? () => openModalHandler(chatKey) : handleSend}
          >
            {isEmpty ? (
              <img src="/photo.svg" alt="" />
            ) : (
              <img src="/send.svg" alt="" />
            )}
          </button>
        </div>
      </footer>
    </header>
  );
};

export default ChatCard1;