const TaskList = ({ tasks, onDelete, onToggle }) => {
  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} className="task-row">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />

          <span>{task.title}</span>

          <button onClick={() => onDelete(task.id)}>❌</button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
