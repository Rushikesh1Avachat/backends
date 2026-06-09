const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const upload = require("../middleware/upload");

// GET all tasks
router.get("/", taskController.getAllTasks);

// GET single task by ID
router.get("/:id", taskController.getTask);

// POST create new task (with optional file upload)
router.post("/", upload.single("linkedFile"), taskController.createTask);

// PUT update task (with optional file upload)
router.put("/:id", upload.single("linkedFile"), taskController.updateTask);

// DELETE task
router.delete("/:id", taskController.deleteTask);

// GET file download
router.get("/:id/file", taskController.downloadFile);

module.exports = router;
