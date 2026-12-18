const taskService = require('../services/taskService');

/**
 * Handle GET /tasks.
 */
function getAllTasks(req, res, next) {
  try {
    const tasks = taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
}

/**
 * Handle GET /tasks/:id.
 */
function getTaskById(req, res, next) {
  try {
    const task = taskService.getTaskById(req.params.id);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Handle POST /tasks.
 */
function createTask(req, res, next) {
  try {
    const task = taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Handle PUT /tasks/:id.
 */
function updateTask(req, res, next) {
  try {
    const task = taskService.updateTask(req.params.id, req.body);
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Handle DELETE /tasks/:id.
 */
function deleteTask(req, res, next) {
  try {
    const task = taskService.deleteTask(req.params.id);
    res.status(200).json({ message: 'Task deleted successfully', task });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
