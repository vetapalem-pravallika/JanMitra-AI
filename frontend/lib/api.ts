import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const analyzeIssue = async (description: string) => {
  const response = await api.post("/analyze", {
    description,
  });

  return response.data;
};