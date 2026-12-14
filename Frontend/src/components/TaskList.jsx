
import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  search,
  setSearch,
  filter,
  setFilter,
  onEdit,
  onDelete,
  onStatusChange,
  loading,
}) {
  return (
    <section className="task-section">
      <h2>Your Tasks ({tasks.length})</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <p className="message">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="message">No tasks found. Add your first task!</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
