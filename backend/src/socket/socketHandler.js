const Message = require("../models/message");

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("send_message", async (data) => {
      try {
        const { username, text } = data;

        if (!username || !text) {
          return;
        }

        // Save message to MongoDB
        const message = await Message.create({
          username,
          text
        });

        // Send the new message to all connected users
        io.emit("receive_message", message);
      } catch (error) {
        console.error("Socket message error:", error.message);

        socket.emit("message_error", {
          message: "Failed to send message"
        });
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = socketHandler;