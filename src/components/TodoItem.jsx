
export default function TodoItem({
  todo,
  toggleComplete,
  deleteTask,
  setEditingId,
  setTask
}) {
  return (
    <li className="todo-item">
      <span
        style={{
          textDecoration: todo.completed
            ? "line-through"
            : "none",
        }}
      >
        {todo.text}
      </span>

      <div>
        <button onClick={() => toggleComplete(todo.id)}>
          ✓
        </button>

        <button
          onClick={() => {
            setEditingId(todo.id);
            setTask(todo.text);
          }}
        >
          Edit
        </button>

        <button onClick={() => deleteTask(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}