const { Conversation } = require("../model/conversation");
const { Messages } = require("../model/message");
const Users = require("../model/users");
const errorHandler = require("../utils/error_handler");

const conversation = errorHandler(async (req, res) => {
          const userId = req.user.id;
              console.log("User ID:", userId); 
              const conversations = await Conversation.find({
                    $or: [
                       {participantOne: userId},
                       {participantTwo: userId}       
                    ]
              })
              .populate('participantOne', 'name username')
              .populate('participantTwo', 'name username');
               console.log("Conversations:", conversations);

    const result = await Promise.all(conversations.map(
        async (conversation) => {
            const lastMessage = 
            await Messages.findOne({ conversationId: conversation._id }).
            sort({ createdAt: -1 });
            const otherParticipant = 
            conversation.participantOne._id.toString() === userId.toString()
                ? conversation.participantTwo
                : conversation.participantOne;
            return {
                conversationId: conversation._id.toString(),
                name: otherParticipant.name,
                username: otherParticipant.username,
                lastMessage: lastMessage ? lastMessage.content : null, 
                createdAt: lastMessage ? lastMessage.createdAt : null 
            };
        }
    ));
    res.json(result);
});


const getUsernameById = async (userId) => {
    try {
        const user = await Users.findById(userId).select('name');
        return user ? user.name : null; 
    } catch (error) {
        console.error("Error fetching username:", error);
        return null;
    }
};
const deleteConv = errorHandler(async (req, res) => {
  const { conversationId } = req.params;

  // احذف المحادثة
  const deletedConv = await Conversation.findByIdAndDelete(conversationId);
  if (!deletedConv) {
    return res.status(404).json({ message: "المحادثة غير موجودة" });
  }

  // احذف الرسائل التابعة إلها
  await Messages.deleteMany({ conversationId });

  res.status(200).json({
    message: "تم حذف المحادثة وكل الرسائل بنجاح",
    conversationId,
  });
});

const getUserConversations = async (req, res) => {
  try {
    const { userId } = req.params; // جاي من الـ URL مثلا: /conversation/list/:userId
    if (!userId) {
      return res.status(400).json({ message: "userId مطلوب" });
    }

    // جيب كل المحادثات يلي هالمستخدم مشارك فيها
    const conversations = await Conversation.find({
      $or: [{ participantOne: userId }, { participantTwo: userId }],
    });

    let results = [];

    for (let conv of conversations) {
      // جيب آخر رسالة بالمحادثة
      const lastMessage = await Messages.findOne({ conversationId: conv._id })
        .sort({ createdAt: -1 })
        .lean();

      // حدد الطرف الثاني (الاسم)
      const otherId =
        conv.participantOne.toString() === userId
          ? conv.participantTwo
          : conv.participantOne;

      const otherName = await getUsernameById(otherId);

      results.push({
        conversationId: conv._id,
        otherId,
        otherName,
        lastMessage: lastMessage ? lastMessage.content : null,
        lastMessageAt: lastMessage ? lastMessage.createdAt : null,
      });
    }

    return res.status(200).json(results);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
const cheakOrCreateConversation = errorHandler(async (req, res) => {
  const { participantId } = req.body; // الطرف الثاني (admin أو user)
  const currentUserId = req.user.id;

  if (!participantId || !currentUserId) return res.status(400).json({ message: "ID required" });
  if (currentUserId === participantId) return res.status(400).json({ message: "Cannot chat with yourself" });

  let conversation = await Conversation.findOne({
    $or: [
      { participantOne: currentUserId, participantTwo: participantId },
      { participantOne: participantId, participantTwo: currentUserId }
    ]
  });

  if (!conversation) {
    conversation = new Conversation({
      participantOne: currentUserId,
      participantTwo: participantId
    });
    await conversation.save();
  }

  res.status(200).json({
    conversationId: conversation._id.toString(),
    participantOne: conversation.participantOne.toString(),
    participantTwo: conversation.participantTwo.toString(),
    createdAt: conversation.createdAt
  });
});
module.exports = {
          conversation,
          getUsernameById,
          cheakOrCreateConversation,
          getUserConversations,
          deleteConv
}