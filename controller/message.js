const { Conversation } = require("../model/conversation");
const { Messages } = require("../model/message");
const errorHandler = require("../utils/error_handler");
const mongoose = require("mongoose");

const getOrCreateConversation = async (req, res) => {
  try {
    const { userId, adminId } = req.body;
console.log(req.body); // <--- شوف شو جاي فعليًا

    if (!userId || !adminId) {
      return res.status(400).json({ message: "userId و adminId مطلوبين" });
    }

    // ابحث عن محادثة موجودة
    let conversation = await Conversation.findOne({
      $or: [
        { participantOne: userId, participantTwo: adminId },
        { participantOne: adminId, participantTwo: userId },
      ],
    });

    // إذا ما في محادثة → أنشئ جديدة
    if (!conversation) {
      conversation = new Conversation({
        participantOne: userId,
        participantTwo: adminId,
      });
      await conversation.save();
    }

    return res.status(200).json({ conversationId: conversation._id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

   const saveMessage = async (conversationId, senderId, content) => {
  console.log("saveMessage called with:", { conversationId, senderId, content });

  if (!conversationId || !senderId || !content) {
    throw new Error("المعلومات المطلوبة مفقودة");
  }

  if (!mongoose.Types.ObjectId.isValid(conversationId)) {
    throw new Error("conversationId غير صالح");
  }
  if (!mongoose.Types.ObjectId.isValid(senderId)) {
    throw new Error("senderId غير صالح");
  }

  const conv = await Conversation.findById(conversationId);
  if (!conv) {
    throw new Error("المحادثة غير موجودة");
  }

  const doc = new Messages({
  conversationId,
  senderId,
  content,
});

  const saved = await doc.save();
  console.log("Message saved:", saved);
  return saved;
};


const getConversationById = async (req, res) => {
  try {
    const { conversationId } = req.params; // نفترض أنه يجي في URL
    if (!conversationId) {
      return res.status(400).json({ message: "conversationId مطلوب" });
    }

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ message: "المحادثة غير موجودة" });
    }

    // جلب كل الرسائل الخاصة بهذه المحادثة
    const messages = await Messages.find({ conversationId }).sort({ createdAt: 1 });

    return res.status(200).json({ conversation, messages });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
module.exports = {
          getOrCreateConversation,
          saveMessage,
          getConversationById
}