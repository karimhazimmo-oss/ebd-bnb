import "dotenv/config";
import express from "express";
import dns from "node:dns";
import { connectDB } from "./db.js";
import listingRoutes from "./routes/listingRoutes.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Create Express application
const app = express();

// ---------- middleware ----------
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});
app.use(express.json());

// ---------- routes ----------
app.get("/", (req, res) => {
  res.send("Welcome to ebd bnb");
});

app.use("/api/listings", listingRoutes);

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