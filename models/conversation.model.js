const pool = require('../db');
async function createConversation(user1_id, user2_id) {
  const conversation = await pool.query(
    'INSERT INTO conversation DEFAULT VALUES RETURNING id',
  );
  const one = await pool.query(
    'INSERT INTO Conversation_participants(user_id, conversation_id) VALUES($1, $2)',
    [user1_id, conversation.rows[0].id],
  );
  const two = await pool.query(
    'INSERT INTO Conversation_participants(user_id, conversation_id) VALUES($1, $2)',
    [user2_id, conversation.rows[0].id],
  );
  return conversation.rows[0];
}
async function getConversationByUser(user_id) {
  const getTheConversations = await pool.query(
    'SELECT * FROM Conversation_participants INNER JOIN conversation ON conversation.id = conversation_participants.conversation_id  WHERE conversation_participants.user_id = $1',
    [user_id],
  );
  return getTheConversations.rows;
}
module.exports = { createConversation, getConversationByUser };
