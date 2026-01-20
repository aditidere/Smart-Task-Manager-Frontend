import React from "react";

function TaskItem({ text, completed, onDelete, onToggle }) {
  return (
    <li className="task-item">

      {/* LEFT SIDE */}
      <div className="task-left">
        <input
          type="checkbox"
          checked={completed}
          onChange={onToggle}
        />

        <span className={`task-text ${completed ? "completed" : ""}`}>
          {text}
        </span>
      </div>

      {/* RIGHT SIDE */}
      <button className="delete-btn" onClick={onDelete}>
        ✕
      </button>

    </li>
  );
}

export default TaskItem;
