let tasks = [];
let nextId = 1;

/**
 * Create an Error instance annotated with an HTTP status code.
 * @param {number} statusCode - HTTP status code.
 * @param {string} message - Error message.
 * @returns {Error} Error object with statusCode property.
 */
function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

/**
 * Check whether a value is a non-null, non-array plain object.
 * @param {unknown} value - Value to check.
 * @returns {boolean} True if plain object.
 */
function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Parse and validate a positive integer task ID.
 * @param {string|number} rawId - Raw ID input.
 * @returns {number} Validated numeric ID.
 */
function parseTaskId(rawId) {
  const str = String(rawId);
  if (!/^\d+$/.test(str)) {
    throw createHttpError(400, 'Invalid task ID');
  }
  const id = Number(str);
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw createHttpError(400, 'Invalid task ID');
  }
  return id;
}

/**
 * Return all tasks.
 * @returns {Array<object>} Copy of stored tasks.
 */
function getAllTasks() {
  return tasks
    .filter((task) => task.completed === true)
    .map((task) => ({ ...task }));
}

/**
 * Find a task by ID.
 * @param {string|number} rawId - Task ID.
 * @returns {object} Matching task copy.
 */
function getTaskById(rawId) {
  const id = parseTaskId(rawId);
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    throw createHttpError(404, 'Task not found');
  }
  return { ...task };
}

/**
 * Create and store a new task.
 * @param {object} data - Task payload.
 * @returns {object} Created task copy.
 */
function createTask(data) {
  if (!isPlainObject(data)) {
    throw createHttpError(400, 'Request body must be a JSON object');
  }

  if (typeof data.title !== 'string' || data.title.trim().length === 0) {
    throw createHttpError(400, 'Title is required and must be a non-empty string');
  }

  if (data.description !== undefined && typeof data.description !== 'string') {
    throw createHttpError(400, 'Description must be a string');
  }

  if (data.completed !== undefined && typeof data.completed !== 'boolean') {
    throw createHttpError(400, 'Completed must be a boolean');
  }

  const newTask = {
    id: nextId++,
    title: data.title.trim(),
    description: data.description !== undefined ? data.description : '',
    completed: data.completed !== undefined ? data.completed : false,
  };

  tasks.push(newTask);
  return { ...newTask };
}

/**
 * Update an existing task by ID.
 * @param {string|number} rawId - Task ID.
 * @param {object} data - Fields to update.
 * @returns {object} Updated task copy.
 */
function updateTask(rawId, data) {
  const id = parseTaskId(rawId);
  const task = tasks.find((item) => item.id === id);
  if (!task) {
    throw createHttpError(404, 'Task not found');
  }

  if (!isPlainObject(data)) {
    throw createHttpError(400, 'Request body must be a JSON object');
  }

  const hasTitle = data.title !== undefined;
  const hasDescription = data.description !== undefined;
  const hasCompleted = data.completed !== undefined;

  if (!hasTitle && !hasDescription && !hasCompleted) {
    throw createHttpError(
      400,
      'At least one field (title, description, or completed) is required'
    );
  }

  if (hasTitle) {
    if (typeof data.title !== 'string' || data.title.trim().length === 0) {
      throw createHttpError(400, 'Title must be a non-empty string');
    }
  }

  if (hasDescription && typeof data.description !== 'string') {
    throw createHttpError(400, 'Description must be a string');
  }

  if (hasCompleted && typeof data.completed !== 'boolean') {
    throw createHttpError(400, 'Completed must be a boolean');
  }

  if (hasTitle) {
    task.title = data.title.trim();
  }
  if (hasDescription) {
    task.description = data.description;
  }
  if (hasCompleted) {
    task.completed = data.completed;
  }

  return { ...task };
}

/**
 * Delete a task by ID.
 * @param {string|number} rawId - Task ID.
 * @returns {object} Deleted task copy.
 */
function deleteTask(rawId) {
  const id = parseTaskId(rawId);
  const index = tasks.findIndex((item) => item.id === id);
  if (index === -1) {
    throw createHttpError(404, 'Task not found');
  }

  const [deletedTask] = tasks.splice(index, 1);
  return { ...deletedTask };
}

/**
 * Reset in-memory storage (intended for test isolation).
 */
function resetTasks() {
  tasks = [];
  nextId = 1;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  resetTasks,
};
