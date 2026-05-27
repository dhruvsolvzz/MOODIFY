import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // backend URL
  withCredentials: true,
});

export async function uploadSong({ mood, file }) {
  const payload = new FormData();
  payload.append("mood", mood);
  payload.append("file", file);

  const response = await api.post("/api/songs", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function getSongs({ mood }) {
  const response = await api.post("/api/songs/mySong", { mood });
  return response.data;
}