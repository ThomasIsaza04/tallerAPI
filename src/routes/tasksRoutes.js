const express = require('express');
const router = express.Router();
const { createTask, getTasks, getTasksByUser } = require('../controllers/tasksController');

router.post('/tasks', createTask);
router.get('/tasks', getTasks);
router.get('/tasks/user/:userId', getTasksByUser);

module.exports = router;