import {
  createPaste as createPasteService,
  getPasteById as getPasteByIdService,
} from "../services/paste.service.js";

import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

// Create paste
export const createPaste = asyncHandler(async (req, res) => {
  const paste = await createPasteService(req.body);

  const response = new ApiResponse(201, "Paste created successfully", {
    id: paste.shortId,
    url: `/api/pastes/${paste.shortId}`,
    expiresAt: paste.expiresAt,
  });

  res.status(response.statusCode).json(response);
});

// Get paste
export const getPasteById = asyncHandler(async (req, res) => {
  const paste = await getPasteByIdService(req.params.id);

  const response = new ApiResponse(200, "Paste retrieved successfully", {
    id: paste.shortId,
    content: paste.content,
    views: paste.views,
    maxViews: paste.maxViews,
    expiresAt: paste.expiresAt,
    createdAt: paste.createdAt,
  });

  res.status(response.statusCode).json(response);
});
