const express = require('express');
const { uploadSong } = require('../controllers/songs.controller');
const upload = require('../middleware/songs.middleware');
const { getSongs } = require('../controllers/songs.controller');

const router = express.Router();
router.post('/', upload.single('file'), uploadSong); // Use the upload middleware to handle file uploads
router.post('/mySong', getSongs);

module.exports = router;