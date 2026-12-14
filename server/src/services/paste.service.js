import { randomBytes } from "crypto";
import Paste from "../models/paste.model.js";
import ApiError from "../utils/ApiError.js";

// Create a new paste
export const createPaste = async ({ content, ttl, maxViews }) => {
  const shortId = randomBytes(8).toString("hex");

  const expiresAt = ttl ? new Date(Date.now() + ttl * 1000) : null;

  const paste = await Paste.create({
    shortId,
    content,
    expiresAt,
    maxViews: maxViews ?? null,
  });

  return paste;
};

// Retrieve a paste safely
export const getPasteById = async (shortId) => {
  const now = new Date();

  // Atomically check availability and increment views
  const paste = await Paste.findOneAndUpdate(
    {
      shortId,
      $and: [
        {
          $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }],
        },
        {
          $or: [
            { maxViews: null },
            {
              $expr: {
                $lt: ["$views", "$maxViews"],
              },
            },
          ],
        },
      ],
    },
    {
      $inc: { views: 1 },
    },
    { returnDocument: "after", runValidators: true },
  );

  if (paste) {
    return paste;
  }

  // Determine why the paste was unavailable
  const existingPaste = await Paste.findOne({ shortId });

  if (!existingPaste) {
    throw new ApiError(404, "Paste not found");
  }

  if (existingPaste.expiresAt && existingPaste.expiresAt <= now) {
    throw new ApiError(410, "Paste has expired");
  }

  if (
    existingPaste.maxViews !== null &&
    existingPaste.views >= existingPaste.maxViews
  ) {
    throw new ApiError(410, "Paste view limit exceeded");
  }

  throw new ApiError(404, "Paste not found");
};
