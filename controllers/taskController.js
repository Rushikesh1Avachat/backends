const TaskService = require("../services/task.service");

const TaskServiceInstance = new TaskService();

/**
 * Get all tasks
 */
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await TaskServiceInstance.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching tasks",
      error: error.message,
    });
  }
};

/**
 * Get a single task by ID
 */
exports.getTask = async (req, res) => {
  try {
    const task = await TaskServiceInstance.getById(req.params.id);
    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching task",
      error: error.message,
    });
  }
};

/**
 * Create a new task
 */
exports.createTask = async (req, res) => {
  try {
    const { title, description, deadline } = req.body;

    // Validate required fields
    if (!title || !description || !deadline) {
      return res.status(400).json({
        message: "Title, description, and deadline are required",
      });
    }

    const taskData = {
      title,
      description,
      deadline: new Date(deadline),
      status: "TODO",
    };

    // Handle file upload if present
    if (req.file) {
      taskData.linkedFile = req.file.buffer;
      taskData.linkedFileName = req.file.originalname;
    }

    const task = await TaskServiceInstance.create(taskData);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({
      message: "Error creating task",
      error: error.message,
    });
  }
};

/**
 * Update a task
 */
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, deadline, status } = req.body;

    // Prepare update body
    const updateBody = {};
    if (title) updateBody.title = title;
    if (description) updateBody.description = description;
    if (deadline) updateBody.deadline = new Date(deadline);
    if (status) updateBody.status = status;

    // If file uploaded, attach buffer and name
    if (req.file) {
      updateBody.linkedFile = req.file.buffer;
      updateBody.linkedFileName = req.file.originalname;
    }

    const updatedTask = await TaskServiceInstance.update(id, updateBody);
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(400).json({
      message: "Error updating task",
      error: error.message,
    });
  }
};

/**
 * Delete a task
 */
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await TaskServiceInstance.delete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      deletedTask,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting task",
      error: error.message,
    });
  }
};

/**
 * Download file associated with a task
 */
exports.downloadFile = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await TaskServiceInstance.getById(id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (!task.linkedFile) {
      return res.status(404).json({ message: "No file associated with this task" });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${task.linkedFileName || "file.pdf"}"`);
    res.send(task.linkedFile);
  } catch (error) {
    res.status(500).json({
      message: "Error downloading file",
      error: error.message,
    });
  }
};
