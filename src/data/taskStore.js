import { randomUUID } from 'node:crypto';

export function createTaskStore() {
    const tasks = new Map();

    return {
        list() {
            return [...tasks.values()].map((task) => ({ ...task }));
        },
        get(id) {
            const task = tasks.get(id);
            const ans = task ? { ...task } : null;
            return ans;
        },
        create(fields) {
            const now = new Date().toISOString();
            const task = {
                id: randomUUID(),
                title: fields.title,
                description: fields.description,
                completed: fields.completed ?? false,
                createdAt: now,
                updatedAt: now,
            };
            tasks.set(task.id, task);
            return { ...task };
        },
        update(id, fields) {
            const task = tasks.get(id);
            if(!task) return null;

            const updateTask = {
                ...task,
                ...fields,
                updatedAt: new Date().toISOString(),
            };
            tasks.set(id, updateTask);
            return { ...updateTask };
        },
        delete(id) {
            return tasks.delete(id);
        },
    };
}