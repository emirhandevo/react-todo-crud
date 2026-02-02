export const createTodo = (text) => ({
    id: crypto.randomUUID(),
    text,
    complated: false,
});