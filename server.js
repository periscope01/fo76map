const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const dataFile = path.join(__dirname, 'data', 'markers.json');

// Ensure data directory and file exist
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]));
}

// Get all markers
app.get('/api/markers', (req, res) => {
    fs.readFile(dataFile, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to read markers' });
        }
        res.json(JSON.parse(data));
    });
});

// Add a new marker
app.post('/api/markers', (req, res) => {
    const newMarker = req.body;
    
    // basic validation
    if (!newMarker.lat || !newMarker.lng || !newMarker.name) {
        return res.status(400).json({ error: 'Missing required fields: lat, lng, name' });
    }

    fs.readFile(dataFile, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to read markers' });
        }
        
        let markers = JSON.parse(data);
        newMarker.id = Date.now().toString(); // simple ID
        markers.push(newMarker);
        
        fs.writeFile(dataFile, JSON.stringify(markers, null, 2), (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Failed to save marker' });
            }
            res.status(201).json(newMarker);
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
