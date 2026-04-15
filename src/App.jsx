import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabase";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // 🔹 1. Fetch Data
  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("id", { ascending: false });

    if (error) console.log(error);
    else setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 🔹 2. Add Todo
  const addTodo = async () => {
    if (!input) return;

    const { error } = await supabase
      .from("todos")
      .insert([{ text: input }]);

    if (error) console.log(error);

    setInput("");
    fetchTodos();
  };

  // 🔹 3. Update Todo
  const updateTodo = async () => {
    if (!input) return;

    const { error } = await supabase
      .from("todos")
      .update({ text: input })
      .eq("id", editId);

    if (error) console.log(error);

    setInput("");
    setEditId(null);
    fetchTodos();
  };

  // 🔹 4. Delete Todo
  const deleteTodo = async (id) => {
    await supabase.from("todos").delete().eq("id", id);
    fetchTodos();
  };

  // 🔹 5. Toggle Complete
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
        <h2>To-Do List</h2>

        {/* Input */}
        <div className="input-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task..."
          />

          {/* Add / Update Button */}
          <button onClick={editId ? updateTodo : addTodo}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* List */}
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {/* Text */}
              <span
                onClick={() => toggleTodo(todo)}
                className={todo.is_completed ? "done" : ""}
              >
                {todo.text}
              </span>

              {/* Buttons */}
              <div>
                <button
                  onClick={() => {
                    setInput(todo.text);
                    setEditId(todo.id);
                  }}
                >
                  ✏️
                </button>

                <button onClick={() => deleteTodo(todo.id)}>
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