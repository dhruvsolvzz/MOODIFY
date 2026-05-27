import { getSongs } from "../services/songs.api";
import { useContext } from "react";
import { SongsContext } from "../context/songs.context";

export const useSongs = () => {
  const context = useContext(SongsContext);
  const { songs, setSongs, loading, setLoading } = context;

  async function handleGetSongs(mood) {
    setLoading(true);
    try {
      const response = await getSongs({ mood });
      setSongs(response.songs);
      return response.songs;
    } catch (error) {
      console.log(error);
      setSongs(null);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { songs, loading, handleGetSongs };
};
