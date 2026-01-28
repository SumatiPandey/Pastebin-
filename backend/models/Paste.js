const mongoose = require("mongoose");

const pasteSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: () =>
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15),
  },
  content: {
    type: String,
    required: true,
  },
  ttl_seconds: {
    type: Number,
    default: null,
  },
  max_views: {
    type: Number,
    default: null,
  },
  views: {
    type: Number,
    default: 0,
  },
  created_at: {
    type: Date,
    default: () => new Date(),
  },
  expires_at: {
    type: Date,
    default: null,
  },
});

// Index to auto-delete expired documents (TTL)
pasteSchema.index({ expires_at: 1 }, { expireAfterSeconds: 0, sparse: true });

module.exports = mongoose.model("Paste", pasteSchema);
