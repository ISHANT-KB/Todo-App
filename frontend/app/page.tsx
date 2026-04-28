"use client";
import { useEffect, useState } from "react";

const API = "http://localhost:8000";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState<string>("");

  const fetchTodos = async (): Promise<void> => {
    const res = await fetch(`${API}/todos`);
    const data: Todo[] = await res.json();
    setTodos(data);
  };

  useEffect(() => { fetchTodos(); }, []);

  const addTodo = async (): Promise<void> => {
    if (!input.trim()) return;
    await fetch(`${API}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: input }),
    });
    setInput("");
    fetchTodos();
  };

  const toggleTodo = async (todo: Todo): Promise<void> => {
    await fetch(`${API}/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id: number): Promise<void> => {
    await fetch(`${API}/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">📝 My Todo App</h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <button
            onClick={addTodo}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          {todos.length === 0 && (
            <p className="text-center text-gray-400">No tasks yet. Add one above!</p>
          )}
          {todos.map((todo: Todo) => (
            <li key={todo.id} className="flex items-center justify-between gap-2 border border-gray-200 rounded-lg px-4 py-2">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo)}
                  className="w-4 h-4 accent-indigo-600 cursor-pointer"
                />
                <span className={`text-sm ${todo.completed ? "line-through text-gray-400" : "text-gray-700"}`}>
                  {todo.title}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-400 hover:text-red-600 text-lg transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* Footer count */}
        {todos.length > 0 && (
          <p className="text-xs text-gray-400 text-center mt-4">
            {todos.filter((t: Todo) => t.completed).length}/{todos.length} completed
          </p>
        )}
      </div>
    </main>
  );
}