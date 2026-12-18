# TaskFlow API

A clean, modular REST API for managing tasks, built with Node.js and Express. This repository serves as a target codebase for evaluating pull request analysis and code review workflows.

## Technology Stack

- **Runtime:** Node.js (JavaScript)
- **Framework:** Express.js
- **Testing:** Jest & Supertest
- **Linting:** ESLint
- **Storage:** In-memory array

## Installation

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/taskflow-api.git
cd taskflow-api
```

2. Install dependencies:

```bash
npm install
```

## Starting the Server

Start the API server on port `3000` (or set the `PORT` environment variable):

```bash
npm start
```

## API Endpoints

All endpoints accept and return JSON.

### 1. Retrieve All Tasks

- **Endpoint:** `GET /tasks`
- **Response (`200 OK`):**

```json
[
  {
    "id": 1,
    "title": "Complete hackathon project",
    "description": "Build PR Nightwatch",
    "completed": false
  }
]
```

### 2. Retrieve a Task by ID

- **Endpoint:** `GET /tasks/:id`
- **Response (`200 OK`):**

```json
{
  "id": 1,
  "title": "Complete hackathon project",
  "description": "Build PR Nightwatch",
  "completed": false
}
```

- **Error (`404 Not Found`):**

```json
{
  "error": "Task not found"
}
```

### 3. Create a New Task

- **Endpoint:** `POST /tasks`
- **Request Body:**

```json
{
  "title": "Complete hackathon project",
  "description": "Build PR Nightwatch"
}
```

- **Response (`201 Created`):**

```json
{
  "id": 1,
  "title": "Complete hackathon project",
  "description": "Build PR Nightwatch",
  "completed": false
}
```

- **Error (`400 Bad Request`):**

```json
{
  "error": "Title is required and must be a non-empty string"
}
```

### 4. Update an Existing Task

- **Endpoint:** `PUT /tasks/:id`
- **Request Body:**

```json
{
  "title": "Complete hackathon project",
  "description": "Build and test PR Nightwatch",
  "completed": true
}
```

- **Response (`200 OK`):**

```json
{
  "id": 1,
  "title": "Complete hackathon project",
  "description": "Build and test PR Nightwatch",
  "completed": true
}
```

- **Error (`404 Not Found`):**

```json
{
  "error": "Task not found"
}
```

### 5. Delete a Task

- **Endpoint:** `DELETE /tasks/:id`
- **Response (`200 OK`):**

```json
{
  "message": "Task deleted successfully",
  "task": {
    "id": 1,
    "title": "Complete hackathon project",
    "description": "Build and test PR Nightwatch",
    "completed": true
  }
}
```

- **Error (`404 Not Found`):**

```json
{
  "error": "Task not found"
}
```

## Running Tests and Linter

Run the test suite:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

## Project Structure

```text
taskflow-api/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── controllers/
│   │   └── taskController.js
│   └── services/
│       └── taskService.js
├── tests/
│   ├── task.test.js
│   └── taskService.test.js
├── package.json
├── .gitignore
├── eslint.config.js
└── README.md
```
# Task_Flow_API
