import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {

  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {

    if (!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos([...todos, newTodo]);

  };

  const deleteTodo = (id) => {

    setTodos(todos.filter(todo => todo.id !== id));

  };

  const toggleTodo = (id) => {

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );

  };

  const editTodo = (id, newText) => {

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );

  };

  const remaining = todos.filter(todo => !todo.completed).length;

  useEffect(() => {

    document.title = `Todo (${remaining})`;

  }, [remaining]);

return (
  <div className="min-h-screen bg-gradient-to-br from-blue-100 via-slate-100 to-blue-200 py-10 px-4">

    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">

      <Header />

      <TodoForm addTodo={addTodo} />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />

      <div className="mt-8 bg-blue-50 rounded-xl p-4 text-center">

        <span className="font-semibold text-blue-700">

          Todo Belum Selesai : {remaining}

        </span>

      </div>

    </div>

  </div>
);

}

export default App;