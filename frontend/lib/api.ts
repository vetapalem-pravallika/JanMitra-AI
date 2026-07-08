import axios from "axios";

// Automatically looks for the production Cloud Run URL inside Vercel's settings
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000",
});

export const analyzeIssue = async (description: string) => {
  const response = await api.post("/analyze", { description });
  return response.data;
};