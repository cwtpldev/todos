import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabase";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch
  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("id", { ascending: false });

    if (!error) setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add
  const addTodo = async () => {
    if (!input.trim()) return;

    await supabase.from("todos").insert([{ text: input }]);
    setInput("");
    fetchTodos();
  };

  // Update
  const updateTodo = async () => {
    if (!input.trim()) return;

    await supabase
      .from("todos")
      .update({ text: input })
      .eq("id", editId);

    setInput("");
    setEditId(null);
    fetchTodos();
  };

  // Delete
  const deleteTodo = async (id) => {
    await supabase.from("todos").delete().eq("id", id);
    fetchTodos();
  };

  // Toggle
  const toggleTodo = async (todo) => {
    await supabase
      .from("todos")
      .update({ is_completed: !todo.is_completed })
      .eq("id", todo.id);

    fetchTodos();
  };

  return (
    <div className="container">
      <div className="todo-box">
        <h2>✨ To-Do List</h2>

        {/* Input */}
        <div className="input-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                editId ? updateTodo() : addTodo();
              }
            }}
          />

          <button onClick={editId ? updateTodo : addTodo}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* List */}
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span
                onClick={() => toggleTodo(todo)}
                className={`todo-text ${
                  todo.is_completed ? "done" : ""
                }`}
              >
                {todo.text}
              </span>

              <div className="actions">
                <button
                  className="edit-btn"
                  onClick={() => {
                    setInput(todo.text);
                    setEditId(todo.id);
                  }}
                >
                  ✏️
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;