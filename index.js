require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const DB = require('./config/db');
const PORT = process.env.PORT || 3000;

const { saveMessage } = require('./controller/message');
const { getUsernameById } = require('./controller/conversation');
const { Conversation } = require('./model/conversation');

const app = express();
app.use(cors());
app.use(express.json());

DB(); 

const wateen = "/wateen/v1/api/";

app.use(`${wateen}auth`, require('./router/auth'));
app.use(`${wateen}category`, require('./router/category'));
app.use(`${wateen}service`, require('./router/service'));
app.use(`${wateen}package`, require('./router/package'));
app.use(`${wateen}conversation`, require('./router/conversation'));
app.use(`${wateen}message`, require('./router/message'));
app.use(`${wateen}banner`, require('./router/banner'));
app.use(`${wateen}points`, require('./router/points'));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
  transports: ["websocket", "polling"]
});


io.on('connection', (socket) => {
    console.log(`A user connected: ${socket.id}`);

    socket.on('join', (conversationId) => {
        socket.join(conversationId);
        socket.emit('joined', { conversationId });
        console.log(`User joined conversation: ${conversationId}`);
    });

  socket.on('sendMessage', async (message) => {
  const { conversationId, senderId, content } = message;
  if (!conversationId || !senderId || !content) {
    console.warn("sendMessage missing fields:", message);
    return;
  }

  try {
    const savedMessage = await saveMessage(conversationId, senderId, content);

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) return;

    const receiverId = conversation.participantOne.toString() === senderId
      ? conversation.participantTwo
      : conversation.participantOne;

    const senderName = await getUsernameById(senderId);
    const receiverName = await getUsernameById(receiverId);

    const newMessageData = {
      _id: savedMessage._id,
      conversationId,
      senderId,
      senderName,
      receiverId,
      receiverName,
      content,
      createdAt: savedMessage.createdAt
    };

    io.to(conversationId).emit("newMessage", newMessageData);
    io.emit("conversationUpdated", newMessageData);

    console.log(`New message emitted & saved: ${JSON.stringify(newMessageData)}`);
  } catch (e) {
    console.error("Error in sendMessage:", e);
    // ممكن تبعث خطأ للـ sender socket لو بدك:
    socket.emit('errorSavingMessage', { message: e.message });
  }
});


    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
