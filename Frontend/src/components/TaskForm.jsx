
function TaskForm({
  formData,
  setFormData,
  onSubmit,
  editingId,
  onCancel,
  submitting,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="form-card">
      <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

      <form onSubmit={onSubmit}>
        <label>Task Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={100}
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter task description"
          value={formData.description}
          onChange={handleChange}
          maxLength={500}
        />

        <label>Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
        />

        <div className="form-buttons">
          <button type="submit" disabled={submitting}>
            {submitting
              ? "Saving..."
              : editingId
              ? "Update Task"
              : "Add Task"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
