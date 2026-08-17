import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import TaskItem from "../components/TaskItem";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, logout } = useAuth();

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (err) {
      setError("Could not load tasks");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;

    // Optimistic-ish: clear input right away, then sync with server response
    setNewTitle("");
    const { data } = await api.post("/tasks", { title });
    setTasks((prev) => [data, ...prev]);
  }

  async function handleToggle(task) {
    const { data } = await api.patch(`/tasks/${task.id}`, {
      completed: !task.completed,
    });
    setTasks((prev) => prev.map((t) => (t.id === data.id ? data : t)));
  }

  async function handleEdit(id, title) {
    const { data } = await api.patch(`/tasks/${id}`, { title });
    setTasks((prev) => prev.map((t) => (t.id === data.id ? data : t)));
  }

  async function handleDelete(id) {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-10">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-bold">My Tasks</h1>
            <p className="text-neutral-500 text-sm">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="text-neutral-400 hover:text-white text-sm"
          >
            Log out
          </button>
        </div>

        <form onSubmit={handleCreate} className="flex gap-2 mb-6">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-neutral-900 text-white rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 rounded-lg transition-colors"
          >
            Add
          </button>
        </form>

        {loading && <p className="text-neutral-500 text-center">Loading...</p>}
        {error && <p className="text-red-400 text-center">{error}</p>}

        {!loading && tasks.length === 0 && (
          <p className="text-neutral-500 text-center py-10">
            No tasks yet — add your first one above.
          </p>
        )}

        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </ul>

        {tasks.length > 0 && (
          <p className="text-neutral-500 text-sm text-center mt-6">
            {pendingCount} pending / {tasks.length} total
          </p>
        )}
      </div>
    </div>
  );
}
