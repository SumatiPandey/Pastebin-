const express = require("express");
const Paste = require("../models/Paste");
const router = express.Router();

// Helper to get current time (respects TEST_MODE)
const getCurrentTime = (req) => {
  if (process.env.TEST_MODE === "1" && req.headers["x-test-now-ms"]) {
    return new Date(parseInt(req.headers["x-test-now-ms"]));
  }
  return new Date();
};

// GET /api/healthz - Health check
router.get("/healthz", async (req, res) => {
  try {
    // Check database connection
    const state = require("mongoose").connection.readyState;
    const isConnected = state === 1;

    res.json({ ok: isConnected });
  } catch (error) {
    res.json({ ok: false });
  }
});

// POST /api/pastes - Create a new paste
router.post("/pastes", async (req, res) => {
  try {
    const { content, ttl_seconds, max_views } = req.body;

    // Validation
    if (
      !content ||
      typeof content !== "string" ||
      content.trim().length === 0
    ) {
      return res
        .status(400)
        .json({ error: "content is required and must be a non-empty string" });
    }

    if (
      ttl_seconds !== undefined &&
      (typeof ttl_seconds !== "number" ||
        ttl_seconds < 1 ||
        !Number.isInteger(ttl_seconds))
    ) {
      return res
        .status(400)
        .json({ error: "ttl_seconds must be an integer >= 1" });
    }

    if (
      max_views !== undefined &&
      (typeof max_views !== "number" ||
        max_views < 1 ||
        !Number.isInteger(max_views))
    ) {
      return res
        .status(400)
        .json({ error: "max_views must be an integer >= 1" });
    }

    // Create paste object
    const pasteData = {
      content: content.trim(),
      ttl_seconds: ttl_seconds || null,
      max_views: max_views || null,
      views: 0,
      created_at: getCurrentTime(req),
    };

    // Calculate expiry time if TTL is set
    if (ttl_seconds) {
      const expiryTime = new Date(
        getCurrentTime(req).getTime() + ttl_seconds * 1000,
      );
      pasteData.expires_at = expiryTime;
    }

    const paste = new Paste(pasteData);
    await paste.save();

    const appUrl = process.env.APP_URL || "http://localhost:3000";
    res.status(201).json({
      id: paste._id,
      url: `${appUrl}/p/${paste._id}`,
    });
  } catch (error) {
    console.error("Error creating paste:", error);
    res.status(500).json({ error: "Failed to create paste" });
  }
});

// GET /api/pastes/:id - Fetch a paste
router.get("/pastes/:id", async (req, res) => {
  try {
    const paste = await Paste.findById(req.params.id);

    if (!paste) {
      return res.status(404).json({ error: "Paste not found" });
    }

    const currentTime = getCurrentTime(req);

    // Check if expired
    if (paste.expires_at && currentTime >= paste.expires_at) {
      return res.status(404).json({ error: "Paste has expired" });
    }

    // Check if view limit exceeded
    if (paste.max_views !== null && paste.views >= paste.max_views) {
      return res.status(404).json({ error: "View limit exceeded" });
    }

    // Increment view count
    paste.views += 1;
    await paste.save();

    // Calculate remaining views
    const remainingViews =
      paste.max_views !== null ? paste.max_views - paste.views : null;

    res.json({
      content: paste.content,
      remaining_views: remainingViews,
      expires_at: paste.expires_at ? paste.expires_at.toISOString() : null,
    });
  } catch (error) {
    console.error("Error fetching paste:", error);
    res.status(500).json({ error: "Failed to fetch paste" });
  }
});

module.exports = router;
