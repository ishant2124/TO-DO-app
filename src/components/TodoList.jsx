import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  toggleComplete,
  deleteTask,
  setEditingId,
  setTask
}) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
          setEditingId={setEditingId}
          setTask={setTask}
        />
      ))}
    </ul>
  );
}
