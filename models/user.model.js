const pool = require('../db');

async function createUser(name, email, password) {
  const result = await pool.query(
    'INSERT INTO Users (name, email, password) VALUES($1, $2,$3) RETURNING id, name, email ',
    [name, email, password],
  );
  return result.rows[0];
}
async function getUserByEmail(email) {
  const result = await pool.query('SELECT * FROM Users WHERE email = $1', [
    email,
  ]);
  return result.rows[0];
}
module.exports = { createUser, getUserByEmail };
