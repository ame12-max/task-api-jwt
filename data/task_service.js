// data/task_service.js
const Task = require('../models/task');

async function getAll() {
  const docs = await Task.find({}).sort({ createdAt: -1 });
  return docs.map(d => d.toJSON());
}

async function getById(id) {
  const doc = await Task.findById(id);
  return doc ? doc.toJSON() : null;
}

async function createTask({ title, description, dueDate, status }) {
  const doc = await Task.create({ title, description, dueDate, status });
  return doc.toJSON();
}

async function updateTask(id, data) {
  const allowed = ['title', 'description', 'dueDate', 'status'];
  const update = {};
  for (const k of allowed) if (data[k] !== undefined) update[k] = data[k];
  const doc = await Task.findByIdAndUpdate(id, update, { new: true, runValidators: true });
  return doc ? doc.toJSON() : null;
}

async function deleteTask(id) {
  const doc = await Task.findByIdAndDelete(id);
  return !!doc;
}

module.exports = { getAll, getById, createTask, updateTask, deleteTask };
