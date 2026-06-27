import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function TodoForm({ addTodo }) {

  const [text, setText] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    addTodo(text);

    setText("");

  };

  return (

    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 mb-8"
    >

      <input
        type="text"
        placeholder="Masukkan aktivitas..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border-2 border-slate-200 rounded-xl px-4 py-3 focus:border-blue-500 outline-none"
      />

      <button
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-3 flex items-center justify-center gap-2 transition"
      >

        <FaPlus />

        Tambah

      </button>

    </form>

  );

}

export default TodoForm;