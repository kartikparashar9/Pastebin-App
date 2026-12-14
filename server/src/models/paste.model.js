import mongoose from "mongoose";

const pasteSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },

    content: {
      type: String,
      required: true,
    },

    expiresAt: {
      type: Date,
      default: null,
    },

    maxViews: {
      type: Number,
      default: null,
      min: 1,
    },

    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Automatically delete expired documents.
pasteSchema.index(
  { expiresAt: 1 },
  {
    expireAfterSeconds: 0,
    partialFilterExpression: {
      expiresAt: { $type: "date" },
    },
  },
);

const Paste = mongoose.model("Paste", pasteSchema);

export default Paste;
