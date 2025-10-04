import { useState } from "react";

const Chat = ({ employee }) => {
  // Safely handle undefined employee
  const userName = employee?.name || "Unknown";

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;
    const newMessage = { sender: userName, text: input, timestamp: new Date() };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <div className="chat-container">
      <h2>💬 Internal Chat</h2>
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx}>
            <b>{msg.sender}:</b> {msg.text} <small>{msg.timestamp.toLocaleTimeString()}</small>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;
