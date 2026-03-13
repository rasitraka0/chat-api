const express = require('express');
const router = express.Router();
const middleware = require('../middlewares/auth.middleware');
const {
  getMessage,
  sendMessage,
  deleteMessage,
  updateMessage,
} = require('../controllers/message.controller');
router.post('/conversations/:id/messages', middleware, sendMessage);
router.get('/conversations/:id/messages', middleware, getMessage);
router.delete(
  '/conversations/:id/messages/:messageId',
  middleware,
  deleteMessage,
);
router.put('/conversations/:id/messages/:messageId', middleware, updateMessage);
module.exports = router;
