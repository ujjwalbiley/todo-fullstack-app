
function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="task-card">
      <div className="task-details">
        <h3>{task.title}</h3>

        <p>{task.description || "No description provided"}</p>

        {task.dueDate && (
          <small>
            Due Date: {new Date(task.dueDate).toLocaleDateString()}
          </small>
        )}

        <span className={`status status-${task.status.toLowerCase().replace(" ", "-")}`}>
          {task.status}
        </span>
      </div>

      <div className="task-controls">
        <label>Update Status</label>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <div className="task-buttons">
          <button onClick={() => onEdit(task)}>Edit</button>

          <button
            className="delete-btn"
            onClick={() => onDelete(task._id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
