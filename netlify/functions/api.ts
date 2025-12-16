import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import express from "express";
import serverless from "serverless-http";

// Import your express app
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Basic health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

// Add your routes here
app.get("/api/*", (req, res) => {
  res.json({ message: "API endpoint", path: req.path });
});

app.post("/api/*", (req, res) => {
  res.json({ message: "API endpoint", path: req.path, body: req.body });
});

// Export the serverless function
export const handler: Handler = serverless(app);
