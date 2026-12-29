
export function validateTaskInput(input, { currentTask } = {}) {
    const errors = [];

    if(!input || typeof input !== 'object' || Array.isArray(input)) {
        return { value: null, error: ['Request must be JSON object']};
    }

    const value = {};
    for(const field of ['title', 'description']) {
        if(typeof input[field] !== 'string' || input[field].trim().length === 0) {
            errors.push(`${field} must be a non empty string`);
        } else {
            value[field] = input[field].trim();
        }
    }

    if(input.completed === undefined) {
        if(currentTask && currentTask.completed) {
            value.completed = true;
        } else {
            value.completed = false;
        }
    } else if(typeof input.completed !== 'boolean') {
        errors.push('completed must be a boolean');
    } else {
        value.completed = input.completed;
    }

    return { value, errors };
}