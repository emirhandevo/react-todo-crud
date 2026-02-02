export default function TodoItem({ todo, onDelete, onEdit }) {
    return (
        <li className="flex item-center justify-between rounded border px-3 py-2">
            <span>{todo.text}</span>

        <div className="flex gap-3">
            <button
                onClick={() => onEdit(todo)}
                className="text-blue-500 hover:underline"
            >
                Düzenle
            </button>    

            <button
                onClick={() => onDelete(todo.id)}
                className="text-red-500 hover:underline"
            >
                Sil
            </button>
        </div>

        </li>
    );
}