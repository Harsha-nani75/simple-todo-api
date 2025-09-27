import { Request, Response } from 'express';
import { Todo, TodoInput, ApiResponse } from '../types';

class TodoController {
    private todos: Todo[] = [
        { id: 1, title: 'Learn Node.js', description: 'Master Node.js fundamentals', completed: false, createdAt: new Date() },
        { id: 2, title: 'Build REST API', description: 'Create a RESTful API with Express', completed: false, createdAt: new Date() },
        { id: 3, title: 'Deploy to production', description: 'Deploy the application to a cloud platform', completed: true, createdAt: new Date() }
    ];
    private nextId: number = 4;

    createTodo = (req: Request, res: Response): void => {
        try {
            const { title, description, completed = false }: TodoInput = req.body;

            if (!title || title.trim() === '') {
                res.status(400).json({
                    success: false,
                    message: 'Title is required'
                } as ApiResponse<null>);
                return;
            }

            const newTodo: Todo = {
                id: this.nextId++,
                title: title.trim(),
                description: description?.trim(),
                completed: Boolean(completed),
                createdAt: new Date()
            };

            this.todos.push(newTodo);

            res.status(201).json({
                success: true,
                data: newTodo,
                message: 'Todo created successfully'
            } as ApiResponse<Todo>);
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error instanceof Error ? error.message : 'Unknown error'
            } as ApiResponse<null>);
        }
    };

    getTodos = (req: Request, res: Response): void => {
        try {
            const { completed, limit } = req.query;
            let filteredTodos = [...this.todos];

            if (completed !== undefined) {
                filteredTodos = filteredTodos.filter(todo => 
                    todo.completed === (completed === 'true')
                );
            }

            if (limit) {
                const limitNum = parseInt(limit as string);
                if (!isNaN(limitNum)) {
                    filteredTodos = filteredTodos.slice(0, limitNum);
                }
            }

            res.status(200).json({
                success: true,
                data: filteredTodos,
                message: `Found ${filteredTodos.length} todos`
            } as ApiResponse<Todo[]>);
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error instanceof Error ? error.message : 'Unknown error'
            } as ApiResponse<null>);
        }
    };

    getTodoById = (req: Request, res: Response): void => {
        try {
            const id = parseInt(req.params.id);
            
            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid todo ID'
                } as ApiResponse<null>);
                return;
            }

            const todo = this.todos.find(t => t.id === id);
            
            if (!todo) {
                res.status(404).json({
                    success: false,
                    message: 'Todo not found'
                } as ApiResponse<null>);
                return;
            }

            res.status(200).json({
                success: true,
                data: todo,
                message: 'Todo found'
            } as ApiResponse<Todo>);
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error instanceof Error ? error.message : 'Unknown error'
            } as ApiResponse<null>);
        }
    };

    updateTodo = (req: Request, res: Response): void => {
        try {
            const id = parseInt(req.params.id);
            
            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid todo ID'
                } as ApiResponse<null>);
                return;
            }

            const todoIndex = this.todos.findIndex(t => t.id === id);
            
            if (todoIndex === -1) {
                res.status(404).json({
                    success: false,
                    message: 'Todo not found'
                } as ApiResponse<null>);
                return;
            }

            const { title, description, completed } = req.body;

            if (title !== undefined) {
                if (!title || title.trim() === '') {
                    res.status(400).json({
                        success: false,
                        message: 'Title cannot be empty'
                    } as ApiResponse<null>);
                    return;
                }
                this.todos[todoIndex].title = title.trim();
            }

            if (description !== undefined) {
                this.todos[todoIndex].description = description?.trim();
            }

            if (completed !== undefined) {
                this.todos[todoIndex].completed = Boolean(completed);
            }

            this.todos[todoIndex].updatedAt = new Date();

            res.status(200).json({
                success: true,
                data: this.todos[todoIndex],
                message: 'Todo updated successfully'
            } as ApiResponse<Todo>);
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error instanceof Error ? error.message : 'Unknown error'
            } as ApiResponse<null>);
        }
    };

    deleteTodo = (req: Request, res: Response): void => {
        try {
            const id = parseInt(req.params.id);
            
            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid todo ID'
                } as ApiResponse<null>);
                return;
            }

            const todoIndex = this.todos.findIndex(t => t.id === id);
            
            if (todoIndex === -1) {
                res.status(404).json({
                    success: false,
                    message: 'Todo not found'
                } as ApiResponse<null>);
                return;
            }

            const deletedTodo = this.todos.splice(todoIndex, 1)[0];

            res.status(200).json({
                success: true,
                data: deletedTodo,
                message: 'Todo deleted successfully'
            } as ApiResponse<Todo>);
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error instanceof Error ? error.message : 'Unknown error'
            } as ApiResponse<null>);
        }
    };

    toggleTodo = (req: Request, res: Response): void => {
        try {
            const id = parseInt(req.params.id);
            
            if (isNaN(id)) {
                res.status(400).json({
                    success: false,
                    message: 'Invalid todo ID'
                } as ApiResponse<null>);
                return;
            }

            const todo = this.todos.find(t => t.id === id);
            
            if (!todo) {
                res.status(404).json({
                    success: false,
                    message: 'Todo not found'
                } as ApiResponse<null>);
                return;
            }

            todo.completed = !todo.completed;
            todo.updatedAt = new Date();

            res.status(200).json({
                success: true,
                data: todo,
                message: `Todo marked as ${todo.completed ? 'completed' : 'incomplete'}`
            } as ApiResponse<Todo>);
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Internal server error',
                error: error instanceof Error ? error.message : 'Unknown error'
            } as ApiResponse<null>);
        }
    };
}

export default TodoController;