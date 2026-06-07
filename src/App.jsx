import { act, useState } from "react";
import ChatCard1 from "./assets/components/ChatCard1";
import Modal from "./assets/components/Modal";

function App() {
  const [chats, setChats] = useState({
    user1: [
      {
        text: "Привет, как дела?",
        time: "12:21",
        my: false,
        },
    {
      text: "Привет. Нормально. Как у тебя дела?",
      time: "12:41",
      my: true,
    },
    ],

  user2: [
    {
      text: "Привет, как дела?",
      time: "12:21",
      my: true,
    },
    {
      text: "Привет. Нормально. Как у тебя дела?",
      time: "12:41",
      my: false,
    },
  ]
});

  const [ activeChat ,setActiveChat] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModalHandler = (chatKey) => {
    setActiveChat(chatKey);
    setIsModalOpen(true);
  };

  const closeModalHandler = () => {
    setIsModalOpen(false);
    setActiveChat(null);
  };

  const sendMessage = ( chatKey, message ) => {
    const otherChatKey = chatKey === "user1" ? "user2" : "user1";

    const myMessage = {
      ...message,
      my: true,
    };
    
    const otherMessage = {
      ...message,
      my: false,
    };
    setChats((prev) => ({
      ...prev,
      [chatKey]: [...prev[chatKey], myMessage],
      [otherChatKey]: [...prev[otherChatKey], otherMessage],
    }));
  };

 const sendImage = (url, comment) => {
  if (!activeChat) return;
  const otherChat = activeChat === "user1" ? "user2" : "user1";

  const message = {
    text: comment || "",
    time: new Date().toLocaleTimeString().slice(0, 5),
    my: true,
    imageUrl: url,
  };

  setChats((prev) => ({
    ...prev,
    [activeChat]: [...prev[activeChat], message],
    [otherChat]: [...prev[otherChat], { ...message, my: false }],
  }));

  closeModalHandler();
};


  return (
    <div className="cards">
      <ChatCard1
        chatKey="user1"
        name="Александр"
        avatar="/avatar1.svg"
        messages={chats.user1}
        openModalHandler={openModalHandler}
        sendMessage={sendMessage}
      />

      <ChatCard1
        chatKey="user2"
        name="Евгений"
        avatar="/avatar2.svg"
        messages={chats.user2}
        openModalHandler={openModalHandler}
        sendMessage={sendMessage}
      />

      {isModalOpen && (
        <Modal closeModal={closeModalHandler}
         sendImage={(url, comment) => sendImage(url, comment, act)} 
         />
      )}
    </div>
  );
}

export default App;
