require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/pastebin";

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB connection error:", error));

// Routes
const apiRoutes = require("./routes/api");
const pageRoutes = require("./routes/pages");

app.use("/api", apiRoutes);
app.use("/", pageRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Pastebin API is running",
    endpoints: {
      health: "GET /api/healthz",
      create_paste: "POST /api/pastes",
      fetch_paste: "GET /api/pastes/:id",
      view_paste: "GET /p/:id",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
