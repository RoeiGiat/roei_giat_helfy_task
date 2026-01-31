function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  return (
    <div className={`task-item ${task.priority}`}>
      <div
        className="task-title"
        style={{ textDecoration: task.completed ? "line-through" : "none" }}
      >
        {task.title}
      </div>

      <div className="task-actions">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id, !task.completed)}
        />
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          X
        </button>
        <button className="edit-btn" onClick={() => onUpdate(task)}>
          Edit
        </button>
        <span className={`priority-badge ${task.priority}`}>
          {task.priority}
        </span>
      </div>
    </div>
  );
}

export default TaskItem;
