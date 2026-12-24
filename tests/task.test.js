const request = require('supertest');
const app = require('../src/app');
const taskService = require('../src/services/taskService');

describe('TaskFlow API', () => {
  beforeEach(() => {
    taskService.resetTasks();
  });

  describe('GET /tasks', () => {
    test('retrieves all tasks', async () => {
      await request(app).post('/tasks').send({ title: 'Task 1' });
      await request(app)
        .post('/tasks')
        .send({ title: 'Task 2', description: 'Second description' });

      const response = await request(app).get('/tasks');

      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toMatch(/application\/json/);
      expect(response.body).toEqual([
        { id: 1, title: 'Task 1', description: '', completed: false },
        {
          id: 2,
          title: 'Task 2',
          description: 'Second description',
          completed: false,
        },
      ]);
    });
  });

  describe('GET /tasks/:id', () => {
    test('retrieves a task by ID', async () => {
      const createRes = await request(app)
        .post('/tasks')
        .send({ title: 'Complete hackathon project', description: 'Build PR Nightwatch' });

      const response = await request(app).get(`/tasks/${createRes.body.id}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        id: createRes.body.id,
        title: 'Complete hackathon project',
        description: 'Build PR Nightwatch',
        completed: false,
      });
    });

    test('returns 404 when task does not exist', async () => {
      const response = await request(app).get('/tasks/999');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Task not found' });
    });

    test('returns 400 for invalid task ID format', async () => {
      const response = await request(app).get('/tasks/abc');

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid task ID' });
    });
  });

  describe('POST /tasks', () => {
    test('creates a task successfully with defaults', async () => {
      const response = await request(app)
        .post('/tasks')
        .send({ title: 'Write tests' });

      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        id: 1,
        title: 'Write tests',
        description: '',
        completed: false,
      });
    });

    test('rejects a task with a missing title', async () => {
      const response = await request(app)
        .post('/tasks')
        .send({ description: 'No title provided' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    test('rejects a task with an empty or whitespace title', async () => {
      const response = await request(app)
        .post('/tasks')
        .send({ title: '   ' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    test('rejects invalid field types', async () => {
      const response = await request(app)
        .post('/tasks')
        .send({ title: 'Valid title', completed: 'yes' });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Completed must be a boolean' });
    });
  });

  describe('PUT /tasks/:id', () => {
    test('updates an existing task', async () => {
      const createRes = await request(app)
        .post('/tasks')
        .send({ title: 'Old title', description: 'Old desc' });

      const response = await request(app)
        .put(`/tasks/${createRes.body.id}`)
        .send({
          title: 'New title',
          description: 'New desc',
          completed: true,
        });

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        id: createRes.body.id,
        title: 'New title',
        description: 'New desc',
        completed: true,
      });
    });

    test('returns 404 when updating a nonexistent task', async () => {
      const response = await request(app)
        .put('/tasks/999')
        .send({ title: 'Updated', completed: true });

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Task not found' });
    });

    test('returns 400 when updating with empty title or no fields', async () => {
      const createRes = await request(app)
        .post('/tasks')
        .send({ title: 'Existing task' });

      const emptyTitleRes = await request(app)
        .put(`/tasks/${createRes.body.id}`)
        .send({ title: '' });
      expect(emptyTitleRes.status).toBe(400);
      expect(emptyTitleRes.body).toHaveProperty('error');

      const emptyBodyRes = await request(app)
        .put(`/tasks/${createRes.body.id}`)
        .send({});
      expect(emptyBodyRes.status).toBe(400);
      expect(emptyBodyRes.body).toHaveProperty('error');
    });

    test('resets completed status to false when explicitly updated to false', async () => {
      const createRes = await request(app)
        .post('/tasks')
        .send({ title: 'Completed task', completed: true });

      const updateRes = await request(app)
        .put(`/tasks/${createRes.body.id}`)
        .send({ completed: false });

      expect(updateRes.status).toBe(200);

      const getRes = await request(app).get(`/tasks/${createRes.body.id}`);

      expect(getRes.status).toBe(200);
      expect(getRes.body.completed).toBe(false);
    });
  });

  describe('DELETE /tasks/:id', () => {
    test('deletes an existing task', async () => {
      const createRes = await request(app)
        .post('/tasks')
        .send({ title: 'Task to delete' });

      const response = await request(app).delete(`/tasks/${createRes.body.id}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        message: 'Task deleted successfully',
        task: {
          id: createRes.body.id,
          title: 'Task to delete',
          description: '',
          completed: false,
        },
      });

      const getAfterDelete = await request(app).get(`/tasks/${createRes.body.id}`);
      expect(getAfterDelete.status).toBe(404);
    });

    test('returns 404 when deleting a nonexistent task', async () => {
      const response = await request(app).delete('/tasks/999');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Task not found' });
    });
  });

  describe('Unknown routes and malformed JSON', () => {
    test('returns 404 for unknown endpoints', async () => {
      const response = await request(app).get('/unknown');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Route not found' });
    });

    test('returns 400 for malformed JSON body', async () => {
      const response = await request(app)
        .post('/tasks')
        .set('Content-Type', 'application/json')
        .send('{"title":');

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid JSON payload' });
    });
  });

  describe('Security headers', () => {
    test('does not expose X-Powered-By header', async () => {
      const response = await request(app).get('/tasks');

      expect(response.status).toBe(200);
      expect(response.headers['x-powered-by']).toBeUndefined();
    });
  });
});
