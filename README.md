# Chat API

Personal learning project — A simple REST chat API built with Node.js, Express and PostgreSQL.

## Tech Stack
- Node.js + Express.js
- PostgreSQL
- JWT (authentication)
- bcrypt (password hashing)

## Installation

1. Clone the repo
2. Install dependencies: `npm install`
3. Create a `.env` file:
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=chat-app
   DB_USER=postgres
   DB_PASSWORD=yourpassword
   JWT_SECRET=yoursecret
4. Start: `npm run dev`

## Endpoints

### Auth
- `POST /api/register`
- `POST /api/login`

### Conversations
- `POST /api/conversations`
- `GET /api/conversations`

### Messages
- `POST /api/conversations/:id/messages`
- `GET /api/conversations/:id/messages`
- `PUT /api/conversations/:id/messages/:messageId`
- `DELETE /api/conversations/:id/messages/:messageId`

> Personal learning project — backend only, tested with Insomnia.