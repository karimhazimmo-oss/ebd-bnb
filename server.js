import "dotenv/config";
import express from "express";
import dns from "node:dns";
import { connectDB } from "./db.js";
import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing,
} from "./models/Listing.js";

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
async function handleGetAll(req, res) {
  res.json(await getAllListings());
}

async function handleGetOne(req, res) {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.json(listing);
}

async function handleCreate(req, res) {
  const data = req.body || {};

  if (!data.title || data.pricePerNight == null) {
    return res.status(400).json({ error: "title and pricePerNight required" });
  }

  res.status(201).json(await addListing(data));
}

async function handleUpdate(req, res) {
  const data = req.body || {};

  if (!data.title || data.pricePerNight == null) {
    return res.status(400).json({ error: "title and pricePerNight required" });
  }

  const listing = await updateListing(req.params.id, data);

  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.json(listing);
}

async function handleDelete(req, res) {
  const listing = await removeListing(req.params.id);

  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.status(204).end();
}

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