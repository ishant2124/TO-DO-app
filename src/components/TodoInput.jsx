export default function TodoInput({
  task,
  setTask,
  addTask,
  isEditing
}) {
  return (
    <div className="todo-input">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTask();
        }}
      />

      
      <button
  onClick={addTask}
  disabled={task.trim() === ""}
  style={{
    opacity: task.trim() === "" ? 0.5 : 1,
    cursor: task.trim() === "" ? "not-allowed" : "pointer",
  }}
>
  {isEditing ? "Update" : "Add"}
</button>
    </div>
  );
}