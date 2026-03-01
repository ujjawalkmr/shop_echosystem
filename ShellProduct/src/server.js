// server.js
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const app = require("./app");

/// load variable fron .env
dotenv.config();

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`User service running on port ${PORT}`);
});