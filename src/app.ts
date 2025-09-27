import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { setTodoRoutes } from './routes/todoRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Routes
setTodoRoutes(app);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Todo API is running',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Todo API server is running on port ${PORT}`);
    console.log(`📝 API Documentation:`);
    console.log(`   GET    /api/todos - Get all todos`);
    console.log(`   GET    /api/todos/:id - Get specific todo`);
    console.log(`   POST   /api/todos - Create new todo`);
    console.log(`   PUT    /api/todos/:id - Update todo`);
    console.log(`   DELETE /api/todos/:id - Delete todo`);
    console.log(`   PATCH  /api/todos/:id/toggle - Toggle completion`);
    console.log(`   GET    /health - Health check`);
});

export default app;