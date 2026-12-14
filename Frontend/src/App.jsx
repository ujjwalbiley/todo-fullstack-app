
import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/api";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (search.trim()) {
        params.search = search.trim();
      }

      if (filter !== "All") {
        params.status = filter;
      }

      const response = await getTasks(params);

      setTasks(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to fetch tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  // Load tasks when search or filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, filter]);

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const taskData = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        dueDate: formData.dueDate || null,
      };

      if (editingId) {
        await updateTask(editingId, taskData);
      } else {
        await createTask(taskData);
      }

      resetForm();
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save task"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      dueDate: "",
    });

    setEditingId(null);
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id);

    setFormData({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      setError("");

      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task"
      );
    }
  };

  // Update task status
  const handleStatusChange = async (id, status) => {
    try {
      setError("");

      await updateTask(id, { status });
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update status"
      );
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>My To-Do List</h1>
        <p>Organize your work. Complete your goals.</p>
      </header>

      <main className="container">
        <TaskForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          editingId={editingId}
          onCancel={resetForm}
          submitting={submitting}
        />

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        <TaskList
          tasks={tasks}
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          loading={loading}
        />
      </main>

      <footer className="footer">
        <p>Made with React, Node.js and MongoDB</p>
      </footer>
    </div>
  );
}

export default App;
