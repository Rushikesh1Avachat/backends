const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

// Import routes
const taskRoutes = require("./routes/tasks");

// Import MongoDB connection
const { connectDB } = require("./utils/mongodb");

// Initialize Express app
const app = express();

// ====================
// Middleware
// ====================
app.use(cors());

app.use(
  bodyParser.json({
    limit: "10mb",
  })
);

app.use(
  bodyParser.urlencoded({
    limit: "10mb",
    extended: true,
  })
);

app.use(express.json());

// ====================
// Debug Mongo URI
// ====================
console.log(
  "MongoDB URI:",
  process.env.MONGODB_URI
    ? process.env.MONGODB_URI.replace(/\/\/.*@/, "//****:****@")
    : "NOT FOUND"
);

// ====================
// Routes
// ====================
app.use("/api/tasks", taskRoutes);

// Root Route
app.get("/", (req, res) => {
  const dbConnected =
    mongoose.connection &&
    mongoose.connection.readyState === 1;

  res.send(`
    <html>
      <body>
        <h1>Task Manager API</h1>
        <p>MongoDB Status: ${
          dbConnected ? "✅ Connected" : "❌ Disconnected"
        }</p>
      </body>
    </html>
  `);
});

// Health Check
app.get("/api/health", (req, res) => {
  const dbConnected =
    mongoose.connection &&
    mongoose.connection.readyState === 1;

  res.status(200).json({
    success: true,
    mongodb: dbConnected ? "connected" : "disconnected",
    database: mongoose.connection.name || "unknown",
    timestamp: new Date().toISOString(),
  });
});

// ====================
// 404 Handler
// ====================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ====================
// Error Handler
// ====================
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
});

// ====================
// Start Server
// ====================
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();

    console.log(
      "Connected Database:",
      mongoose.connection.name
    );

    console.log(
      "MongoDB State:",
      mongoose.connection.readyState
    );

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(
        `🌐 Health Check: http://localhost:${PORT}/api/health`
      );
    });
  } catch (error) {
    console.error(
      "❌ Failed to start server:",
      error.message
    );
    process.exit(1);
  }
}

startServer();