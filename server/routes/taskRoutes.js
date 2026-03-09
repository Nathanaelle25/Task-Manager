const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// 1. GET ALL TASKS
// URL: GET http://localhost:5000/api/tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 }); // Newest tasks first
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. CREATE A TASK
// URL: POST http://localhost:5000/api/tasks
router.post('/', async (req, res) => {
    const task = new Task({
        title: req.body.title,
        description: req.body.description || ''
    });

    try {
        const newTask = await task.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 3. UPDATE TASK (Toggle Completed Status)
// URL: PUT http://localhost:5000/api/tasks/:id
router.put('/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        task.completed = !task.completed; // Toggles the boolean
        const updatedTask = await task.save();
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. DELETE A TASK
// URL: DELETE http://localhost:5000/api/tasks/:id
router.delete('/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });

        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;