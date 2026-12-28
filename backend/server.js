const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config(); // Load environment variables from .env file

const app = express(); // Create express application

// Middleware to handle CORS and JSON data
app.use(cors());
app.use(express.json());

// Employee routes
app.use("/api/employees", require("./routes/employeeRoutes"));

// Send errors as JSON. Express passes errors from async routes here
app.use((err, req, res, next) => {
    if (err.name === "ValidationError") {
        return res.status(400).json({ message: "Name, role and department are required" });
    }
    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid employee id or value" });
    }
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON" });
    }
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

// Start the server once the database is connected
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
