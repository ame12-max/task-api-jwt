// router/router.js
const express = require('express');
const ctrl = require('../controllers/controller');
const { authenticate, requireRole } = require('../middleware/auth_middleware');

const router = express.Router();

// Auth
router.post('/register', ctrl.register); // public
router.post('/login', ctrl.login);       // public

// Promote user (admin only)
router.post('/promote/:userId', authenticate, requireRole('admin'), ctrl.promote);

// Tasks
router.get('/tasks', authenticate, ctrl.getTasks);            // any authenticated user
router.get('/tasks/:id', authenticate, ctrl.getTaskById);     // any authenticated user
router.post('/tasks', authenticate, requireRole('admin'), ctrl.createTask); // admin only
router.put('/tasks/:id', authenticate, requireRole('admin'), ctrl.updateTask); // admin only
router.delete('/tasks/:id', authenticate, requireRole('admin'), ctrl.deleteTask); // admin only

module.exports = router;
