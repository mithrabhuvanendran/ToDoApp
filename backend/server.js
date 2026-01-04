import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js"
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running..." });
});

// API
app.use("/api/todos", todoRoutes)

connectDB()
  .then(() => {
    console.log("DB connection successful.");
  })
  .catch((err) => {
    console.error("DB connection error", err.message);
  });

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
