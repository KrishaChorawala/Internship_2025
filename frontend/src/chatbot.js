import React, { useState, useEffect, useRef } from "react";
import "./chatbot.css";

function Chatbot() {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi there! How may I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setShowChat(!showChat);

  useEffect(() => {
    if (showChat && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, showChat]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input })
      });

      const data = await res.json();
      const botReply = data.answer?.trim() || "Sorry, I couldn't understand that.";

      if (
        data.answer.includes("Gemini API Error") ||
        data.answer.includes("quota") ||
        data.answer.includes("429")
      ) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text:
              "⚠️ I'm currently experiencing high demand and can't respond right now.\n\nPlease try again later or contact us at support@tripsero.com",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: botReply },
          ...(botReply.toLowerCase().includes("sorry")
            ? [{
                sender: "bot",
                text: "If you'd like to talk to a human, please email us at support@tripsero.com"
              }]
            : [])
        ]);
      }

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, something went wrong. Please try again later or email us at support@tripsero.com."
        }
      ]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      <div className="chat-icon" onClick={toggleChat}>💬</div>

      {showChat && (
        <div className="chat-container">
          <div className="chat-header">
            <h3>Tripsero Assistant</h3>
            <button onClick={toggleChat}>×</button>
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`chat-message ${msg.sender === "user" ? "user" : "bot"} ${msg.text.includes("⚠️") ? "error" : ""}`}
              >
                {msg.text}
              </div>
            ))}
            {loading && <div className="chat-message bot">Typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
            />
            <button onClick={sendMessage}>➤</button>
          </div>

          <div className="contact-support-tip">
            Need more help? <a href="mailto:support@tripsero.com">Contact Support</a>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
