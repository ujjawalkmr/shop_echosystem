// app.js
const express = require("express");
const cors = require("cors");
const shellProductRoutes = require("./routes/shellProductRoute");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/shell_product", shellProductRoutes);

module.exports = app;