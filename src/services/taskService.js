import { createTaskStore } from '../data/taskStore.js';

export function createTaskService(store = createTaskStore()) {
    return {
        listTasks: () => store.list(),
        getTask: (id) => store.get(id),
        createTask: (fields) => store.create(fields),
        updateTask: (id, fields) => store.update(id, fields),
        deleteTask: (id) => store.delete(id),
    };
}