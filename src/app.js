const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.disable('x-powered-by');

app.use(express.json());
app.use('/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode >= 500 ? 'Internal server error' : err.message;
  return res.status(statusCode).json({ error: message });
});

module.exports = app;
