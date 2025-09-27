import { Router, Express } from 'express';
import TodoController from '../controllers/todoController';

const router = Router();
const todoController = new TodoController();

export function setTodoRoutes(app: Express) {
    app.use('/api/todos', router);

    // CRUD operations
    router.post('/', todoController.createTodo);
    router.get('/', todoController.getTodos);
    router.get('/:id', todoController.getTodoById);
    router.put('/:id', todoController.updateTodo);
    router.delete('/:id', todoController.deleteTodo);
    
    // Additional operations
    router.patch('/:id/toggle', todoController.toggleTodo);
}