import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function Home() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [editingTodo, setEditingTodo] = useState(null);

  const addTodo = (todo) => {
    setTodos([...todos, todo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const updateTodo = (updatedTodo) => {
    setTodos(todos.map((t) => (t.id === updatedTodo.id ? updatedTodo : t)));
    setEditingTodo(null);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 text-3xl font-bold">Todo App</h1>

      <TodoForm
        onAdd={addTodo}
        onUpdate={updateTodo}
        editingTodo={editingTodo}
      />

      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onEdit={setEditingTodo}
      />
    </div>
  );
}