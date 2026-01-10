import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import connectDB from "./config/db.js";

import adminRoutes from "./routes/adminRoutes.js"
import govtUpdateRoutes from "./routes/govtUpdateRoutes.js"
import professionalUpdateRoutes from "./routes/professionalUpdateRoutes.js"

dotenv.config();

const app = express();

// CORS Configuration
const corsOptions = {
  origin: 'https://www.zero2career.in' || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));


app.get("/", (req, res) => {
  res.send("Zero2Career API is running");
});

app.use("/api/v1",adminRoutes);
app.use("/api/v1",govtUpdateRoutes);
app.use("/api/v1",professionalUpdateRoutes);

// Error handler 
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: err.message,
  });
});

// Connect to database on startup
if (mongoose.connection.readyState === 0) {
  connectDB();
}

// For Vercel serverless
export default app;

// For local development
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
