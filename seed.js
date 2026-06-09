const mongoose = require("mongoose");
require("dotenv").config();

const Task = require("./models/Task");

// Sample tasks data
const sampleTasks = [
  {
    title: "Study TypeScript",
    description: "Read the documentation and make notes.",
    status: "TODO",
    deadline: new Date("2024-08-19"),
    createdOn: new Date("2024-08-16"),
  },
  {
    title: "Refer to documentation for mysql",
    description: "Complete before deadline",
    status: "DONE",
    deadline: new Date("2024-08-17"),
    createdOn: new Date("2024-08-16"),
  },
  {
    title: "Test description",
    description: "Feel description",
    status: "TODO",
    deadline: new Date("2024-08-18"),
    createdOn: new Date("2024-08-16"),
  },
];

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/taskmanager";
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log("✅ MongoDB connected");
    
    // Clear existing tasks
    await Task.deleteMany({});
    console.log("🗑️  Cleared existing tasks");
    
    // Insert sample tasks
    const createdTasks = await Task.insertMany(sampleTasks);
    console.log(`✅ ${createdTasks.length} sample tasks created successfully`);
    
    console.log("\n📋 Sample tasks:");
    createdTasks.forEach((task, index) => {
      console.log(`${index + 1}. ${task.title} (${task.status})`);
    });
    
    await mongoose.connection.close();
    console.log("\n✅ Database seeding completed!");
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();
