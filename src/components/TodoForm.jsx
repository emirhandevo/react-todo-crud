import { useEffect, useState } from "react";
import { createTodo } from "../interfaces/todo";

export default function TodoForm({ onAdd, onUpdate, editingTodo }) {
    const [text, setText] = useState("");
    
    useEffect(() => {
        if (editingTodo) {
            setText(editingTodo.text);
        }
    }, [editingTodo]);

    const submit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        if (editingTodo) {
            onUpdate({ ...editingTodo, text});
        } else {
            onAdd(createTodo(text));
        }
            setText("");
    };
    return (
        <form onSubmit={submit} className="mb-4 flex gap-2">
            <input
                className="flex-1 rounded border px-3 py-2"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Todo yaz..."
            />
            <button className="rounded bg-blue-600 px-4 py-2 text-white">{editingTodo ? "Kaydet" : "Ekle"}</button>
        </form>
    );
}