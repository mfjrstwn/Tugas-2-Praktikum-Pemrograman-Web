import { useState } from "react";
import { FaEdit, FaTrash, FaSave } from "react-icons/fa";

function TodoItem({
  todo,
  deleteTodo,
  toggleTodo,
  editTodo,
}) {

  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const save = () => {

    if (!newText.trim()) return;

    editTodo(todo.id, newText);

    setIsEditing(false);

  };

  return (

    <div className="bg-slate-50 border rounded-xl p-4 hover:shadow-lg transition">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div className="flex items-center gap-3 flex-1">

          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
            className="w-5 h-5"
          />

          {isEditing ? (

            <input
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="border rounded-lg px-3 py-2 flex-1"
            />

          ) : (

            <span
              className={`text-lg flex-1 ${
                todo.completed
                  ? "line-through text-gray-400"
                  : "text-slate-700"
              }`}
            >

              {todo.text}

            </span>

          )}

        </div>

        <div className="flex gap-2">

          {isEditing ? (

            <button
              onClick={save}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >

              <FaSave />

              Simpan

            </button>

          ) : (

            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >

              <FaEdit />

              Edit

            </button>

          )}

          <button
            onClick={() => deleteTodo(todo.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >

            <FaTrash />

            Hapus

          </button>

        </div>

      </div>

    </div>

  );

}

export default TodoItem;