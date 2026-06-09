const Task = require("../models/Task");

class TaskService {
  find = async () => {
    const tasks = await Task.find({}).sort({ createdOn: -1 });
    return tasks;
  };

  getById = async (id) => {
    const task = await Task.findById(id);
    return task;
  };

  create = async (body) => {
    const task = new Task(body);
    const savedTask = await task.save();
    return savedTask;
  };

  update = async (id, body) => {
    const updatedTask = await Task.findByIdAndUpdate(id, body, {
      new: true,
    });
    return updatedTask;
  };

  delete = async (id) => {
    const deletedTask = await Task.findByIdAndDelete(id);
    return deletedTask;
  };
}

module.exports = TaskService;
