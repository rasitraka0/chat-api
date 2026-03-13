const pool = require('../db');

async function createMessage(conversationId, userId, content) {
  const message = await pool.query(
    'INSERT INTO Message(conversation_id, sender_id, content)VALUES ($1, $2, $3) RETURNING *',
    [conversationId, userId, content],
  );
  return message.rows[0];
}
async function getMessageByConversation(conversationId) {
  const allMessage = await pool.query(
    'SELECT * FROM Message WHERE conversation_id = $1',
    [conversationId],
  );
  return allMessage.rows;
}
async function deleteMessageModel(messageId) {
  const deleted = await pool.query(
    'DELETE FROM Message WHERE id=$1 RETURNING * ',
    [messageId],
  );
  return deleted.rows[0];
}
async function updateMessageModel(content, messageId) {
  const uptated = await pool.query(
    'UPDATE Message SET Content =$1 WHERE id =$2 RETURNING *',
    [content, messageId],
  );
  return uptated.rows[0];
}
async function getMessageById(messageId) {
  const getMessage = await pool.query('SELECT * FROM Message WHERE id =$1 ', [
    messageId,
  ]);
  return getMessage.rows[0];
}
module.exports = {
  createMessage,
  getMessageByConversation,
  deleteMessageModel,
  updateMessageModel,
  getMessageById,
};
