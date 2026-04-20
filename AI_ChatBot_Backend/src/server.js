import "dotenv/config";
import express from "express";
import chatRouter from "./routes/chatRouter.js";
import cors from "cors";

// create express app
const app = express();

// Enable CORS for all routes 
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// Set the port from environment variable or default to 3000
const port = process.env.PORT || 3000;

// Basic route for testing
app.get("/", (req, res) => {
  res.send("Hello, World! Im back on attack! with start");
});

// Use the chat router for API routes
app.use("/api", chatRouter);

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

// prepare proper curl command for testing the chat endpoint
// curl -X POST http://localhost:3000/api/chat -H "Content-Type: application/json" -d '{"message": "Hello, how are you?"}'
