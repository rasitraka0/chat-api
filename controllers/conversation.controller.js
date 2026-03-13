const {
  createConversation,
  getConversationByUser,
} = require('../models/conversation.model');
async function newConversation(req, res) {
  try {
    const user1_id = req.user.id;
    const user2_id = req.body.receiverId;
    const conversation = await createConversation(user1_id, user2_id);
    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
  }
}
async function getAllConversations(req, res) {
  try {
    const user_id = req.user.id;
    const allConversation = await getConversationByUser(user_id);
    res.status(201).json(allConversation);
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
    console.log(error);
  }
}

module.exports = { newConversation, getAllConversations };
