# Simple To-Do List API (CRUD)

A simple REST API for managing to-do lists with full CRUD operations, built with TypeScript and Express.

---

## 🚀 Features

- **Create** new todos with validation
- **Read** all todos or a specific todo by ID
- **Update** existing todos
- **Delete** todos
- **Toggle** completion status
- **Filter** todos by completion status
- **Limit** number of results
- **Health check** endpoint
- **Error handling** and validation
- **Security** middleware (Helmet, CORS)
- **TypeScript** support with proper typing

---

## 📋 API Endpoints

### Todos

- `GET /api/todos` - Get all todos (supports filtering and limiting)
- `GET /api/todos/:id` - Get a specific todo by ID
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo by ID
- `DELETE /api/todos/:id` - Delete a todo by ID
- `PATCH /api/todos/:id/toggle` - Toggle completion status

### System

- `GET /health` - Health check

---

## 🔧 Installation

```bash
# Install dependencies
npm install

# Start the server
npm start

# Start in development mode (with hot reload)
npm run dev
```

---

## 📖 Usage Examples

### Create a new todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express.js", "description": "Master Express fundamentals", "completed": false}'
```

### Get all todos

```bash
curl http://localhost:3000/api/todos
```

### Get completed todos only

```bash
curl http://localhost:3000/api/todos?completed=true
```

### Get todos with limit

```bash
curl http://localhost:3000/api/todos?limit=5
```

### Update a todo

```bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express.js - Updated", "completed": true}'
```

### Toggle completion status

```bash
curl -X PATCH http://localhost:3000/api/todos/1/toggle
```

### Delete a todo

```bash
curl -X DELETE http://localhost:3000/api/todos/1
```

---

## 📊 Response Format

All responses follow this format:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🛠️ Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

---

## 📝 Todo Schema

```typescript
interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
```

---

## 🎯 Learning Objectives

- Understanding REST API principles
- CRUD operations implementation
- TypeScript with Express.js
- Express.js middleware usage
- Request/response handling
- Error handling and validation
- API documentation
- Type safety and interfaces

---

## 🔍 Query Parameters

### GET /api/todos

- `completed` (boolean) - Filter by completion status
- `limit` (number) - Limit number of results

---

## 🚨 Error Handling

The API includes comprehensive error handling for:

- Invalid todo IDs
- Missing required fields
- Empty titles
- Server errors
- Type validation

---

## 🏗️ Project Structure

```
src/
├── app.ts              # Main application file
├── controllers/        # Request handlers
│   └── todoController.ts
├── routes/             # Route definitions
│   └── todoRoutes.ts
├── models/             # Data models
│   └── todo.ts
└── types/              # TypeScript interfaces
    └── index.ts
```

---

## 📄 License

This project is licensed under the MIT License.