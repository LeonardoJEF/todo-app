import { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function saveEdit() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed);
    }
    setIsEditing(false);
  }

  return (
    <li className="flex items-center gap-3 bg-neutral-900 rounded-lg px-4 py-3 group">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        className="w-5 h-5 rounded accent-indigo-500 shrink-0"
      />

      {isEditing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => e.key === "Enter" && saveEdit()}
          className="flex-1 bg-neutral-800 text-white rounded px-2 py-1 outline-none"
        />
      ) : (
        <span
          onDoubleClick={() => setIsEditing(true)}
          className={`flex-1 cursor-text ${
            task.completed
              ? "line-through text-neutral-500"
              : "text-white"
          }`}
        >
          {task.title}
        </span>
      )}

      <button
        onClick={() => onDelete(task.id)}
        className="text-neutral-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Delete task"
      >
        ✕
      </button>
    </li>
  );
}
