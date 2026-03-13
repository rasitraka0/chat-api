const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail } = require('../models/user.model');

async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    const hashedPassowrd = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, hashedPassowrd);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Error serveur' });
  }
}
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await getUserByEmail(email);
    if (!user) return res.status(404).json({ error: 'Users not found' });

    const passwordVerify = await bcrypt.compare(password, user.password);
    if (!passwordVerify)
      return res.status(401).json({ error: 'incorrect password' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });
    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Error server' });
  }
}
module.exports = { register, login };
