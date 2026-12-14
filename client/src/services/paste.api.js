import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Create a new paste
export const createPaste = async (pasteData) => {
  const response = await api.post("/pastes", pasteData);

  return response.data;
};

// Retrieve a paste by ID
export const getPasteById = async (id) => {
  const response = await api.get(`/pastes/${id}`);

  return response.data;
};

export default api;
