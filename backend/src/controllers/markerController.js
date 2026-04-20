const Marker = require('../models/Marker');
const fs = require('fs');
const csv = require('csv-parser');

// @route   POST /api/upload-data
// @desc    Upload new geographical data (JSON payload, OR file via multer: CSV/JSON/Image)
exports.uploadData = async (req, res) => {
    try {
        // If a file was uploaded
        if (req.file) {
            const filePath = req.file.path;
            const mimetype = req.file.mimetype;
            const originalname = req.file.originalname;

            if (mimetype === 'application/json' || originalname.endsWith('.json')) {
                // Handle JSON file parsing
                const fileData = fs.readFileSync(filePath, 'utf8');
                let jsonData = JSON.parse(fileData);
                if (!Array.isArray(jsonData)) { jsonData = [jsonData]; } // ensure array
                const insertedData = await Marker.insertMany(jsonData);
                return res.status(201).json({ success: true, message: 'JSON file parsed successfully', data: insertedData });
                
            } else if (mimetype === 'text/csv' || originalname.endsWith('.csv')) {
                // Handle CSV file simple parsing
                const results = [];
                fs.createReadStream(filePath)
                    .pipe(csv())
                    .on('data', (data) => {
                        // Very basic casting for schema matching
                        if (data.latitude) data.latitude = parseFloat(data.latitude);
                        if (data.longitude) data.longitude = parseFloat(data.longitude);
                        results.push(data);
                    })
                    .on('end', async () => {
                        const insertedData = await Marker.insertMany(results);
                        return res.status(201).json({ success: true, message: 'CSV file parsed successfully', data: insertedData });
                    });
                return; // Express sends the response inside the stream callback

            } else if (mimetype.startsWith('image/')) {
                // Handle Image, merging with possible other formdata bounds (latitude, etc)
                const newMarker = new Marker({
                    latitude: req.body.latitude ? parseFloat(req.body.latitude) : 0,
                    longitude: req.body.longitude ? parseFloat(req.body.longitude) : 0,
                    type: req.body.type || 'IMINT',
                    metadata: req.body.metadata || {},
                    imageUrl: `/uploads/${req.file.filename}`
                });
                const insertedData = await newMarker.save();
                return res.status(201).json({ success: true, message: 'Image uploaded successfully', data: insertedData });
            }
        } 
        
        // Fallback: If no file, they might have sent JSON via standard req.body
        if (Object.keys(req.body).length > 0) {
            const data = req.body;
            let insertedData;
            if (Array.isArray(data)) {
                insertedData = await Marker.insertMany(data);
            } else {
                const newMarker = new Marker(data);
                insertedData = await newMarker.save();
            }
            return res.status(201).json({ success: true, message: 'JSON body processed successfully', data: insertedData });
        }

        return res.status(400).json({ success: false, message: 'No file or valid data provided' });

    } catch (error) {
        console.error('Upload error:', error);
        return res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// @route   GET /api/get-markers
// @desc    Retrieve all geographical points
exports.getMarkers = async (req, res) => {
    try {
        const markers = await Marker.find({});
        res.status(200).json({
            success: true,
            count: markers.length,
            data: markers
        });
    } catch (error) {
        console.error('Fetch error:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
