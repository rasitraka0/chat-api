const express = require('express');
const pool = require('./db');
const authRouter = require('./routes/auth.routes');
const conversationsRouter = require('./routes/conversation.routes');
const messageRouter = require('./routes/message.routes');
const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api', authRouter);
app.use('/api', conversationsRouter);
app.use('/api', messageRouter);
app.listen(PORT, () => {
  console.log(`serveur tourne sur le port ${PORT}`);
});
