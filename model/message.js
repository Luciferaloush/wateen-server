// const mongoose = require('mongoose');
// const messageSchema = new mongoose.Schema({
//     conversationId: { 
//         type: mongoose.Schema.Types.ObjectId,
//          ref: 'Conversation',
//           required: true
//          },
//     senderId: { type: mongoose.Schema.Types.ObjectId,
//          ref: 'User', 
//          required: true
//          },
//     content: { type: String, required: true },
//     createdAt: { type: Date, default: Date.now }
// });

// const Messages = mongoose.model('Messages', messageSchema);
//  module.exports = {Messages};

// model/message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  conversationId: { type: mongoose.Schema.Types.ObjectId, ref: "Conversation", required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true },
  // optional fields:
  senderName: { type: String },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  receiverName: { type: String },
}, { timestamps: true });

const Messages = mongoose.model("Messages", messageSchema);
module.exports = { Messages };
