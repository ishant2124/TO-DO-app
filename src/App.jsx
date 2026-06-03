import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);

  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const isEditing = editingId !== null;

  // SAVE STATE (UNDO/REDO)
  const saveState = (currentTodos) => {
    setPast((prev) => [...prev, currentTodos]);
    setFuture([]);
  };

  // ADD / EDIT
  const addTask = () => {
    if (task.trim() === "") return;

    saveState(todos);

    if (isEditing) {
      setTodos(
        todos.map((todo) =>
          todo.id === editingId
            ? { ...todo, text: task }
            : todo
        )
      );

      setHistory((prev) => [
        ...prev,
        { type: "EDIT", text: task },
      ]);

      setEditingId(null);
      setTask("");
      return;
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setHistory((prev) => [
      ...prev,
      { type: "ADD", text: task },
    ]);

    setTask("");
  };

  // DELETE
  const deleteTask = (id) => {
    const deleted = todos.find((t) => t.id === id);

    saveState(todos);

    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );

    setHistory((prev) => [
      ...prev,
      { type: "DELETE", text: deleted?.text },
    ]);
  };

  // TOGGLE
  const toggleComplete = (id) => {
    saveState(todos);

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );

    setHistory((prev) => [
      ...prev,
      { type: "TOGGLE", id },
    ]);
  };

  // UNDO
  const undo = () => {
    if (past.length === 0) return;

    const previous = past[past.length - 1];

    setPast((prev) => prev.slice(0, -1));
    setFuture((prev) => [...prev, todos]);
    setTodos(previous);
  };

  // REDO
  const redo = () => {
    if (future.length === 0) return;

    const next = future[future.length - 1];

    setFuture((prev) => prev.slice(0, -1));
    setPast((prev) => [...prev, todos]);
    setTodos(next);
  };

  // LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="container">
      <h1>Todo App</h1>

      {/* EDIT MODE */}
      {editingId && (
        <p style={{ color: "orange" }}>
          ✏️ Editing mode active
        </p>
      )}

      {/* UNDO / REDO */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={undo} disabled={past.length === 0}>
          Undo
        </button>

        <button onClick={redo} disabled={future.length === 0}>
          Redo
        </button>
      </div>

      {/* HISTORY BUTTON */}
      <button
        onClick={() => setShowHistory(!showHistory)}
      >
        {showHistory ? "Hide History" : "Show History"}
      </button>

      {/* HISTORY UI */}
      {showHistory && (
        <div className="history">
          <h3>History</h3>

          {history.length === 0 ? (
            <p>No history yet</p>
          ) : (
            history.map((h, i) => (
              <p key={i}>
                {h.type === "ADD" &&
                  `➕ Added "${h.text}"`}
                {h.type === "DELETE" &&
                  `🗑 Deleted "${h.text}"`}
                {h.type === "TOGGLE" &&
                  `✔ Toggled task`}
                {h.type === "EDIT" &&
                  `✏️ Edited task to "${h.text}"`}
              </p>
            ))
          )}
        </div>
      )}

      {/* INPUT */}
      <TodoInput
        task={task}
        setTask={setTask}
        addTask={addTask}
        isEditing={isEditing}
      />

      {/* LIST */}
      <TodoList
        todos={todos}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
        setEditingId={setEditingId}
        setTask={setTask}
      />
    </div>
  );
}

export default App;