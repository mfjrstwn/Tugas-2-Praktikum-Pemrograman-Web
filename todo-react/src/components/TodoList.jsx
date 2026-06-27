import TodoItem from "./TodoItem";

function TodoList({

  todos,
  deleteTodo,
  toggleTodo,
  editTodo,

}) {

  if (todos.length === 0) {

    return (

      <p className="text-center text-gray-500">

        Belum ada to do.

      </p>

    );

  }

  return (

    <div className="space-y-3">

      {todos.map(todo => (

        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
        />

      ))}

    </div>

  );

}

export default TodoList;