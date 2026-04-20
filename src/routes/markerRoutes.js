const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const { uploadData, getMarkers } = require('../controllers/markerController');

router.post('/upload-data', upload.single('file'), uploadData);
router.get('/get-markers', getMarkers);

module.exports = router;
