const express = require('express');
const router = express.Router();
const conversationController = require('../controller/conversation');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/my-conversation', auth, conversationController.conversation);
router.post('/check-conv',auth ,conversationController.cheakOrCreateConversation);
router.get("/list/:userId", auth, conversationController.getUserConversations);
router.get("/list/admin/:userId", admin, conversationController.getUserConversations);
router.delete("/list/:userId", auth, conversationController.deleteConv);

router.get('/admin/my-conversation', admin, conversationController.conversation);
router.post('/admin/check-conv', admin, conversationController.cheakOrCreateConversation);

module.exports = router;