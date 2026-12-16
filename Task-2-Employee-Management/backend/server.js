
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Employify Employee Management API is running",
  });
});

// Authentication API routes
app.use("/api/auth", authRoutes);

// Employee API routes
app.use("/api/employees", employeeRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
