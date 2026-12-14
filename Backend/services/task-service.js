const Task = require("../models/task-model");

exports.getAllTasks = async (search, status) => {
  const filter = {};

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  if (status) {
    filter.status = status;
  }

  return await Task.find(filter).sort({ createdAt: -1 });
};

exports.getTaskById = async (id) => {
  return await Task.findById(id);
};

exports.createTask = async (taskData) => {
  return await Task.create(taskData);
};

exports.updateTask = async (id, taskData) => {
  return await Task.findByIdAndUpdate(id, taskData, {
    new: true,
    runValidators: true,
  });
};

exports.deleteTask = async (id) => {
  return await Task.findByIdAndDelete(id);
};