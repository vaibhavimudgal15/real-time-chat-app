import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000", {
  transports: ["websocket", "polling"],
});

function App() {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [isJoined, setIsJoined] = useState(false);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const handleConnect = () => {
      console.log("Connected to server:", socket.id);
      setConnected(true);
    };

    const handleDisconnect = () => {
      console.log("Disconnected from server");
      setConnected(false);
    };

    const handleMessage = (message) => {
      console.log("Received message:", message);

      setMessages((previousMessages) => [
        ...previousMessages,
        message,
      ]);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("receive_message", handleMessage);

    fetch("http://localhost:5000/api/messages")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load messages");
        }

        return response.json();
      })
      .then((data) => {
        setMessages(data);
      })
      .catch((error) => {
        console.error("Error loading messages:", error);
      });

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("receive_message", handleMessage);
    };
  }, []);

  const joinChat = () => {
    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      return;
    }

    setUsername(trimmedUsername);
    setIsJoined(true);
  };

  const sendMessage = () => {
    const trimmedText = text.trim();
    const trimmedUsername = username.trim();

    if (!trimmedUsername || !trimmedText) {
      return;
    }

    if (!socket.connected) {
      console.error("Socket is not connected");
      return;
    }

    console.log("Sending message:", {
      username: trimmedUsername,
      text: trimmedText,
    });

    socket.emit("send_message", {
      username: trimmedUsername,
      text: trimmedText,
    });

    setText("");
  };

  const handleMessageKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  };

  const handleUsernameKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      joinChat();
    }
  };

  if (!isJoined) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-icon">💬</div>

          <h1>Chat Application</h1>

          <p className="login-subtitle">
            Real-time messaging made simple
          </p>

          <label htmlFor="username">
            Enter your username
          </label>

          <input
            id="username"
            type="text"
            placeholder="e.g. Vaibhavi"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            onKeyDown={handleUsernameKeyDown}
            autoFocus
          />

          <button onClick={joinChat}>
            Join Chat
          </button>

          <p className="login-note">
            No password required
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-page">
      <div className="chat-container">

        <div className="chat-header">
          <div>
            <h1>Chat Application</h1>
            <p>Real-time messaging</p>
          </div>

          <div className="connection-status">
            <span
              className="status-dot"
              style={{
                backgroundColor: connected ? "#22c55e" : "#ef4444",
              }}
            ></span>

            {connected ? "Online" : "Offline"}
          </div>
        </div>

        <div className="user-bar">
          <div>
            <span className="user-label">
              You are chatting as
            </span>

            <strong>{username}</strong>
          </div>
        </div>

        <div className="messages">
          {messages.length === 0 ? (
            <div className="no-messages">
              <div className="empty-icon">💬</div>

              <h3>No messages yet</h3>

              <p>
                Be the first one to send a message!
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                className={`message ${
                  message.username === username
                    ? "own-message"
                    : ""
                }`}
                key={
                  message._id ||
                  `${message.username}-${message.createdAt}-${Math.random()}`
                }
              >
                <div className="message-top">
                  <strong>{message.username}</strong>

                  <small>
                    {new Date(
                      message.createdAt
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </small>
                </div>

                <p>{message.text}</p>

                <span className="message-date">
                  {new Date(
                    message.createdAt
                  ).toLocaleDateString()}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="message-input">
          <input
            type="text"
            placeholder={
              connected
                ? "Type a message..."
                : "Connecting to server..."
            }
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={handleMessageKeyDown}
            disabled={!connected}
          />

          <button
            onClick={sendMessage}
            disabled={!connected || !text.trim()}
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;