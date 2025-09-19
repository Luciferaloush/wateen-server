const express = require('express');
const router = express.Router();
const messageController = require('../controller/message');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.post('/getConvId', auth, messageController.getOrCreateConversation);
router.post('/getConvIdAdmin', admin, messageController.getOrCreateConversation);
router.get('/getConvById/:conversationId', auth, messageController.getConversationById);
router.get('/getConvByIdAdmin/:conversationId', admin, messageController.getConversationById);


module.exports = router;
