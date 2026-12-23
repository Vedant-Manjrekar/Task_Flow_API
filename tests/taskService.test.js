const taskService = require('../src/services/taskService');

describe('taskService', () => {
  beforeEach(() => {
    taskService.resetTasks();
  });

  test('returns an empty array initially', () => {
    expect(taskService.getAllTasks()).toEqual([]);
  });

  test('creates a task with unique ID, optional description, and completed=false by default', () => {
    const first = taskService.createTask({ title: 'First task' });
    const second = taskService.createTask({
      title: 'Second task',
      description: 'With details',
      completed: true,
    });

    expect(first).toEqual({
      id: 1,
      title: 'First task',
      description: '',
      completed: false,
    });
    expect(second).toEqual({
      id: 2,
      title: 'Second task',
      description: 'With details',
      completed: true,
    });
  });

  test('rejects missing or whitespace-only title when creating a task', () => {
    expect(() => taskService.createTask({})).toThrow('Title is required');
    expect(() => taskService.createTask({ title: '   ' })).toThrow(
      'Title is required'
    );
  });

  test('retrieves a task by ID and throws 404 when not found', () => {
    const created = taskService.createTask({ title: 'Lookup task' });
    expect(taskService.getTaskById(created.id)).toEqual(created);

    expect(() => taskService.getTaskById(999)).toThrow('Task not found');
  });

  test('updates title, description, and completed status of an existing task', () => {
    const created = taskService.createTask({
      title: 'Initial',
      description: 'Before',
    });

    const updated = taskService.updateTask(created.id, {
      title: 'Updated',
      description: 'After',
      completed: true,
    });

    expect(updated).toEqual({
      id: created.id,
      title: 'Updated',
      description: 'After',
      completed: true,
    });
  });

  test('marks a completed task as incomplete via updateTask', () => {
    const created = taskService.createTask({
      title: 'Finished feature',
      completed: true,
    });

    const updated = taskService.updateTask(created.id, { completed: false });

    expect(updated).toEqual({
      id: created.id,
      title: 'Finished feature',
      description: '',
      completed: false,
    });
  });

  test('deletes a task by ID and throws 404 if already deleted', () => {
    const created = taskService.createTask({ title: 'To delete' });
    const deleted = taskService.deleteTask(created.id);

    expect(deleted).toEqual(created);
    expect(taskService.getAllTasks()).toEqual([]);
    expect(() => taskService.deleteTask(created.id)).toThrow('Task not found');
  });
});
