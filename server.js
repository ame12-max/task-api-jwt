// server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const router = require('./router/router');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 7658;

app.use(express.json());

// mount router
app.use('/', router);

// global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(400).json({ message: 'Invalid id' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Token expired' });
  }
  res.status(500).json({ message: 'Something went wrong' });
});

async function start() {
  try {
    if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not defined in .env');
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, { autoIndex: true });
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}

start();
