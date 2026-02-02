import TodoItem from "./TodoItem";

export default function TodoList({ todos, onDelete, onEdit}) {
    return (
        <ul className="space-y-2">
            {todos.map((todo) => (
                <TodoItem 
                    key={todo.id} 
                    todo={todo} 
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    );
}