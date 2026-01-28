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

// GET /p/:id - View a paste (HTML)
router.get("/p/:id", async (req, res) => {
  try {
    const paste = await Paste.findById(req.params.id);

    if (!paste) {
      return res.status(404).send("<h1>404 - Paste not found</h1>");
    }

    const currentTime = getCurrentTime(req);

    // Check if expired
    if (paste.expires_at && currentTime >= paste.expires_at) {
      return res.status(404).send("<h1>404 - Paste has expired</h1>");
    }

    // Check if view limit exceeded
    if (paste.max_views !== null && paste.views >= paste.max_views) {
      return res.status(404).send("<h1>404 - View limit exceeded</h1>");
    }

    // Increment view count
    paste.views += 1;
    await paste.save();

    // Escape content for safe HTML rendering
    const escapedContent = escapeHtml(paste.content);

    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Paste</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            max-width: 900px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background-color: white;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          pre {
            background-color: #f0f0f0;
            padding: 15px;
            border-radius: 4px;
            overflow-x: auto;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            line-height: 1.5;
          }
          .meta {
            color: #666;
            font-size: 14px;
            margin-top: 20px;
          }
          a {
            color: #0066cc;
            text-decoration: none;
          }
          a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Paste #${escapeHtml(paste._id)}</h1>
          <pre>${escapedContent}</pre>
          <div class="meta">
            <p><a href="/">← Back to home</a></p>
          </div>
        </div>
      </body>
      </html>
    `;

    res.type("text/html").send(html);
  } catch (error) {
    console.error("Error viewing paste:", error);
    res.status(500).send("<h1>500 - Server Error</h1>");
  }
});

// Helper function to escape HTML
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

module.exports = router;
