import express from 'express';
import cors from 'cors';
import { createTaskRoutes } from './routes/taskRoutes.js';
import { createTaskService } from './services/taskService.js';
import { errorHandle } from './middleware/errorHandle.js';
import { notFound } from './middleware/notFound.js';

export function createApp({ taskService = createTaskService()} = {}) {
    const app = express();

    app.use(cors({
        origin: process.env.BASE_URL || 'http:localhost:5173',
        credentials: true,
        methods:['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization']
    }));

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    app.use('/tasks', createTaskRoutes(taskService));
    app.use(notFound);
    app.use(errorHandle);

    return app;
}