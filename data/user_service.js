// data/user_service.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const SALT_ROUNDS = 12;

function signToken(user) {
  const payload = { sub: user.id, username: user.username, role: user.role };
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
  return jwt.sign(payload, secret, { expiresIn });
}

async function getUserCount() {
  return User.estimatedDocumentCount();
}

async function register({ username, password }) {
  if (!username || !password) {
    const err = new Error('username and password are required');
    err.status = 400;
    throw err;
  }
  const existing = await User.findOne({ username });
  if (existing) {
    const e = new Error('username already taken');
    e.status = 409;
    throw e;
  }
  const isFirst = (await getUserCount()) === 0;
  const role = isFirst ? 'admin' : 'user';
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ username, passwordHash, role });
  return user.toJSON();
}

async function login({ username, password }) {
  if (!username || !password) {
    const e = new Error('username and password are required');
    e.status = 400;
    throw e;
  }
  const user = await User.findOne({ username });
  if (!user) {
    const e = new Error('invalid credentials');
    e.status = 401;
    throw e;
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    const e = new Error('invalid credentials');
    e.status = 401;
    throw e;
  }
  const token = signToken(user.toJSON());
  return { token, user: user.toJSON() };
}

async function promote(userId) {
  const user = await User.findById(userId);
  if (!user) return null;
  user.role = 'admin';
  await user.save();
  return user.toJSON();
}

module.exports = { register, login, promote, getUserCount };
