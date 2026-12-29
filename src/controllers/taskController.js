
import { validateTaskInput } from "../services/taskValidator.js";

export function createTaskController(taskService) {

    // GET /tasks: Retrieve a list of all tasks.  

    async function getTasks(req, res) {
        const tasks = taskService.listTasks();
        res.status(200).json({
            data: tasks
        });
    }

    // GET /tasks/:id: Retrieve a specific task by ID.

    async function getTask(req, res, next) {
        const task = taskService.getTask(req.params.id);

        if(!task) {
            return next({
                status: 404,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            data: task
        });
    }

    // POST /tasks: Create a new task. 

    async function createTask(req, res, next) {
        const { value, errors } = validateTaskInput(req.body);

        if(errors.length) {
            return next({
                status: 400,
                message: 'Invalid task',
                details: errors
            });
        }

        const task = taskService.createTask(value);
        res.status(201).json({
            data: task
        });
    }

    // PUT /tasks/:id: Update an existing task by ID.  

    async function updateTask(req, res, next) {
        const currentTask = taskService.getTask(req.params.id);

        if(!currentTask) {
            return next({
                status: 404,
                message: 'Current Task not found'
            });
        }

        const { value, errors } = validateTaskInput(req.body, { currentTask });

        if(errors.length) {
            return next({
                status: 400,
                message: 'Invalid task',
                details: errors
            });
        }

        const task = taskService.updateTask(req.params.id, value);
        res.status(200).json({
            data: task
        });
    }

    // DELETE /tasks/:id: Delete a task by ID.  

    async function deleteTask(req, res, next) {
        const deleted = taskService.deleteTask(req.params.id);

        if(!deleted) {
            return next({
                status: 404,
                message: 'Task not found'
            });
        }

        res.status(204).end();
    }

    return {
        list: getTasks,
        get: getTask,
        create: createTask,
        update: updateTask,
        remove: deleteTask,
    };
}