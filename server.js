import "dotenv/config";
import express from "express";
import dns from "node:dns";
import { connectDB } from "./db.js";
import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "./controllers/listingController.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Create Express application
const app = express();

// ---------- middleware ----------
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
app.use(express.json());

// ---------- MongoDB connection ----------
// Moved to db.js

// ---------- model ----------
// Moved to models/Listing.js

// ---------- route handlers ----------
// Moved to controllers/listingController.js

// ---------- routes ----------
app.get("/", (req, res) => {
  res.send("Welcome to ebd bnb");
});

app.get("/api/listings", handleGetAll);
app.get("/api/listings/:id", handleGetOne);
app.post("/api/listings", handleCreate);
app.put("/api/listings/:id", handleUpdate);
app.delete("/api/listings/:id", handleDelete);

// ---------- start server ----------
async function startServer() {
  try {
    await connectDB();

    app.listen(3000, () => {
      console.log("Server is running on http://localhost:3000");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();