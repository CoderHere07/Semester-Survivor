require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // Vite default port
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/semester-survivor', {
})
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/game', require('./routes/game'));

// Socket.io Connection
// Socket.io Connection
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('join_game', (username) => {
        socket.username = username;
        io.emit('activity_log', `${username} has joined the semester.`);
    });

    socket.on('start_stage', ({ username, stage }) => {
        io.emit('activity_log', `${username} started Semester ${stage}.`);
    });

    socket.on('clear_stage', ({ username, stage }) => {
        io.emit('activity_log', `${username} passed Semester ${stage}!`);
    });

    socket.on('game_over', ({ username, stage }) => {
        io.emit('activity_log', `${username} dropped out at Semester ${stage}. F.`);
    });

    socket.on('disconnect', () => {
        if (socket.username) {
            io.emit('activity_log', `${socket.username} went offline.`);
        }
    });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
