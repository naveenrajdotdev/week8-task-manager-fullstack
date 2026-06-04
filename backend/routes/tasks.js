const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Get all tasks for a specific user
router.get('/', async (req, res) => {
    try {
        const userId = req.query.userId;
        if (!userId) {
            return res.status(400).json({ msg: 'User ID is required' });
        }
        const tasks = await Task.find({ userId }).sort({ date: -1 });
        res.json(tasks);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Create a new task
router.post('/', async (req, res) => {
    try {
        const { userId, title, description, status, time, date } = req.body;

        if (!userId) {
            return res.status(400).json({ msg: 'User ID is required' });
        }

        const newTask = new Task({
            userId,
            title,
            description,
            status: status || 'pending',
            time,
            date: date ? new Date(date) : new Date()
        });

        const task = await newTask.save();
        res.json(task);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Update a task
router.put('/:id', async (req, res) => {
    try {
        const { title, description, status, time, date } = req.body;

        // Build task object
        const taskFields = {};
        if (title) taskFields.title = title;
        if (description !== undefined) taskFields.description = description;
        if (status) taskFields.status = status;
        if (time !== undefined) taskFields.time = time;
        if (date) taskFields.date = date;

        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Task not found' });

        task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: taskFields },
            { new: true }
        );

        res.json(task);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete a task
router.delete('/:id', async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Task not found' });

        await Task.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Task removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
