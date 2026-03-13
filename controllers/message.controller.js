const {
  createMessage,
  getMessageByConversation,
  deleteMessageModel,
  updateMessageModel,
  getMessageById,
} = require('../models/message.model');

async function getMessage(req, res) {
  try {
    const conversationId = req.params.id;
    const allMessage = await getMessageByConversation(conversationId);
    res.status(200).json(allMessage);
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
  }
}
async function sendMessage(req, res) {
  try {
    const conversationId = req.params.id;
    const userId = req.user.id;
    const content = req.body.content;

    const message = await createMessage(conversationId, userId, content);
    res.status(200).json(message);
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
  }
}
async function deleteMessage(req, res) {
  try {
    const messageId = req.params.messageId;
    const userId = req.user.id;
    const senderId = await getMessageById(messageId);
    if (userId !== senderId.sender_id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const deleted = await deleteMessageModel(messageId);
    res.status(200).json(deleted);
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
  }
}
async function updateMessage(req, res) {
  try {
    const messageId = req.params.messageId;
    const content = req.body.content;
    const userId = req.user.id;
    const senderId = await getMessageById(messageId);
    if (userId !== senderId.sender_id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const update = await updateMessageModel(content, messageId);
    console.log(update);

    res.status(200).json(update);
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
  }
}
module.exports = { getMessage, sendMessage, deleteMessage, updateMessage };
