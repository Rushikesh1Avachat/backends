const mongoose = require("mongoose");

// Task Schema
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title for the task"],
      trim: true,
      maxlength: [200, "Title cannot be more than 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide a description for the task"],
      trim: true,
      maxlength: [1000, "Description cannot be more than 1000 characters"],
    },
    status: {
      type: String,
      enum: ["TODO", "DONE"],
      default: "TODO",
    },
    linkedFile: {
      type: Buffer,
      default: null,
    },
    linkedFileName: {
      type: String,
      default: null,
    },
    createdOn: {
      type: Date,
      default: Date.now,
    },
    deadline: {
      type: Date,
      required: [true, "Please provide a deadline for the task"],
    },
  },
  {
    timestamps: true,
  }
);

// Create and export Task model
module.exports = mongoose.model("Task", taskSchema);
