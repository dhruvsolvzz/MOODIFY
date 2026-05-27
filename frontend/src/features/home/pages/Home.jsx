import { useState, useEffect } from "react";
import FaceExpression from "../../Expression/components/FaceExpression";
import { useSongs } from "../hooks/useSongs";
import { uploadSong } from "../services/songs.api";
import { useAuth } from "../../auth/hooks/useAuth";

const moodOptions = ["happy", "sad", "surprised"];

export const Home = () => {
  const { user } = useAuth();
  const { songs, loading, handleGetSongs } = useSongs();
  const [selectedMood, setSelectedMood] = useState("happy");
  const [detectedMood, setDetectedMood] = useState("");
  const [file, setFile] = useState(null);
  const [uploadState, setUploadState] = useState({ status: "idle", message: "" });

  useEffect(() => {
    if (detectedMood) {
      setSelectedMood(detectedMood);
    }
  }, [detectedMood]);

  const handleDetection = (expression) => {
    if (expression) {
      setDetectedMood(expression);
    }
  };

  const handleFileChange = (event) => {
    setFile(event.target.files[0] || null);
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setUploadState({ status: "error", message: "Please select an audio file." });
      return;
    }

    setUploadState({ status: "loading", message: "Uploading song..." });

    try {
      await uploadSong({ mood: selectedMood, file });
      setUploadState({ status: "success", message: "Song uploaded successfully." });
      await handleGetSongs(selectedMood);
    } catch (error) {
      setUploadState({ status: "error", message: "Upload failed. Check console for details." });
      console.error(error);
    }
  };

  const handleFetchMoodSong = async () => {
    setUploadState({ status: "loading", message: "Fetching song for selected mood..." });
    const song = await handleGetSongs(selectedMood);
    if (song) {
      setUploadState({ status: "success", message: "Song loaded for mood: " + selectedMood });
    } else {
      setUploadState({ status: "error", message: "No song found for this mood." });
    }
  };

  return (
    <main style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <section style={{ marginBottom: "2rem" }}>
        <h1>Welcome back, {user?.username || "Moodify user"}</h1>
        <p>Detect your current mood and upload a song that matches it.</p>
      </section>

      <section style={{ display: "grid", gap: "2rem", gridTemplateColumns: "1.2fr 0.8fr" }}>
        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: "18px", padding: "1.5rem" }}>
          <h2>Face Expression Mood Detection</h2>
          <FaceExpression onClick={handleDetection} />
          <p style={{ marginTop: "1rem" }}>
            Detected mood: <strong>{detectedMood || "none"}</strong>
          </p>
          <label style={{ display: "block", marginTop: "1rem" }}>
            Select mood manually:
            <select
              value={selectedMood}
              onChange={(event) => setSelectedMood(event.target.value)}
              style={{ display: "block", marginTop: "0.5rem", padding: "0.8rem", borderRadius: "10px", width: "100%" }}
            >
              {moodOptions.map((mood) => (
                <option key={mood} value={mood}>
                  {mood}
                </option>
              ))}
            </select>
          </label>

          <form onSubmit={handleUpload} style={{ marginTop: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.75rem" }}>
              Choose audio file to upload:
            </label>
            <input type="file" accept="audio/*" onChange={handleFileChange} />
            <button
              type="submit"
              disabled={uploadState.status === "loading"}
              style={{ marginTop: "1rem" }}
            >
              {uploadState.status === "loading" ? "Uploading..." : "Upload song"}
            </button>
          </form>

          <button
            type="button"
            onClick={handleFetchMoodSong}
            disabled={uploadState.status === "loading"}
            style={{ marginTop: "1rem" }}
          >
            Fetch song for {selectedMood}
          </button>

          {uploadState.message && (
            <p style={{ marginTop: "1rem", color: uploadState.status === "error" ? "#ff7b7b" : "#9df39d" }}>
              {uploadState.message}
            </p>
          )}
        </div>

        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: "18px", padding: "1.5rem" }}>
          <h2>Current mood song</h2>
          {loading ? (
            <p>Loading song...</p>
          ) : songs ? (
            <div style={{ display: "grid", gap: "1rem" }}>
              {songs.posterUrl && (
                <img
                  src={songs.posterUrl}
                  alt={songs.title}
                  style={{ width: "100%", borderRadius: "14px", objectFit: "cover" }}
                />
              )}
              <div>
                <h3>{songs.title || "Unknown title"}</h3>
                <p>{songs.artist || "Unknown artist"}</p>
                <p>Mood: {songs.mood}</p>
              </div>
              {songs.url && (
                <audio controls style={{ width: "100%" }}>
                  <source src={songs.url} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              )}
            </div>
          ) : (
            <p>No song loaded yet. Upload one or fetch a mood song.</p>
          )}
        </div>
      </section>
    </main>
  );
};
