require("dotenv").config({ path: __dirname + "/.env" });
const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI;

console.log("Using URI:", uri);

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Connected");
    console.log("Database:", mongoose.connection.name);
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Connect Error:");
    console.error(err);
    process.exit(1);
  });