const express = require('express');
const router = express.Router();
const middleware = require('../middlewares/auth.middleware');
const {
  newConversation,
  getAllConversations,
} = require('../controllers/conversation.controller');

router.post('/conversations', middleware, newConversation);
router.get('/conversations', middleware, getAllConversations);

module.exports = router;
