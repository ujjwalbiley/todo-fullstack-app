
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getTasks = (params = {}) =>
  api.get("/tasks", { params });

export const createTask = (taskData) =>
  api.post("/tasks", taskData);

export const updateTask = (id, taskData) =>
  api.put(`/tasks/${id}`, taskData);

export const deleteTask = (id) =>
  api.delete(`/tasks/${id}`);

export const getTaskById = (id) =>
  api.get(`/tasks/${id}`);
