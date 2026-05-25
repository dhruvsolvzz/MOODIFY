const imagekit = require("../services/storage.services");
const NodeID3 = require("node-id3");
const songsModel = require("../models/songs.model");

const uploadSong = async (req, res) => {
  try {
    const {mood} = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    // extract metadata
    const tags = NodeID3.read(req.file.buffer);

    const audioUpload = imagekit.upload({
      file: req.file.buffer,
      fileName: `${Date.now()}-${req.file.originalname}`,
      folder: "/Moodify/songs"
    });

    const imageUpload = tags.image && tags.image.imageBuffer
      ? imagekit.upload({
          file: tags.image.imageBuffer,
          fileName: `cover-${Date.now()}.jpg`,
          folder: "/Moodify/images"
        })
      : Promise.resolve(null);

    const [audioFile, imageFile] = await Promise.all([audioUpload, imageUpload]);

    const song = await songsModel.create({
      url: audioFile.url,
      posterUrl: imageFile?.url || null,
      title: tags.title || "Unknown Title",
      artist: tags.artist || "Unknown Artist",
      mood: mood || "happy"
    });

    res.status(200).json({
      success: true,

      song: {
        title: tags.title,
        artist: tags.artist,
        album: tags.album,
        mood: mood || "happy",

        audioUrl: audioFile.url,
        coverUrl: imageFile?.url || null,

        audioFileId: audioFile.fileId,
        imageFileId: imageFile?.fileId || null
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Upload failed",
      error: error.message
    });
  }
};

const getSongs = async (req, res) => {
    const mood = req.body.mood 
    const songs = await songsModel.findOne({mood: mood});

    res.status(200).json({
        success: true,
        songs
    });
};

module.exports = {
  uploadSong,
  getSongs
};