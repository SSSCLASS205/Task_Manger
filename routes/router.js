const express = require('express');
const router = express.Router();
const { getTasks, createTask, getTaskById, updateTask, deleteTask } = require('../controls/controls');

router.route('/')
    .get(getTasks)
    .post(createTask);

router.route('/:id')
    .get(getTaskById)
    .patch(updateTask)
    .delete(deleteTask);
    

module.exports = router;