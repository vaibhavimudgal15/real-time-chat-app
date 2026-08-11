# Real-Time Chat Application

A real-time chat application built using React, Node.js, Express, Socket.io, and MongoDB Atlas.

The application allows users to join a chat using a username, send and receive messages in real time, view previous messages, and see message timestamps.

## Features

### Core Features

- React-based frontend
- Node.js + Express backend
- Real-time messaging using Socket.io
- Send messages
- Receive messages instantly without refreshing
- Broadcast messages to connected users
- View previous messages after refreshing
- Message timestamps
- User connection and disconnection handling
- MongoDB database storage
- Clean and organized project structure

### Bonus Features

- Username-based dummy authentication
- Online/offline connection status
- Persistent message storage using MongoDB

## Technology Stack

### Frontend

- React
- Vite
- Socket.io Client

### Backend

- Node.js
- Express
- Socket.io
- Mongoose
- MongoDB Atlas
- CORS
- dotenv
- Nodemon

## Project Structure

```text
chat-app/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── messageController.js
│   │   ├── models/
│   │   │   └── message.js
│   │   ├── routes/
│   │   │   └── messageRoutes.js
│   │   ├── socket/
│   │   │   └── socketHandler.js
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   └── ...
│
└── README.md