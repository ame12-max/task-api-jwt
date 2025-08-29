// controllers/controller.js
const taskService = require('../data/task_service');
const userService = require('../data/user_service');

// Auth
exports.register = async (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    const user = await userService.register({ username, password });
    res.status(201).json(user);
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    const { token, user } = await userService.login({ username, password });
    res.json({ token, user });
  } catch (err) {
    res.status(err.status || 401).json({ message: err.message });
  }
};

exports.promote = async (req, res, next) => {
  try {
    const updated = await userService.promote(req.params.userId);
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// Tasks
exports.getTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.getAll();
    res.json(tasks);
  } catch (err) { next(err); }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const t = await taskService.getById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Task not found' });
    res.json(t);
  } catch (err) { next(err); }
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, status } = req.body || {};
    if (!title || !description || !dueDate) {
      return res.status(400).json({ message: 'Missing required fields: title, description, dueDate' });
    }
    const t = await taskService.createTask({ title, description, dueDate, status });
    res.status(201).json(t);
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const t = await taskService.updateTask(req.params.id, req.body || {});
    if (!t) return res.status(404).json({ message: 'Task not found' });
    res.json(t);
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const ok = await taskService.deleteTask(req.params.id);
    if (!ok) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) { next(err); }
};
