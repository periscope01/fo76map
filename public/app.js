document.addEventListener('DOMContentLoaded', () => {
    // We are using L.CRS.Simple for a flat image map
    const map = L.map('map', {
        crs: L.CRS.Simple,
        minZoom: -2,
        maxZoom: 2,
        zoomControl: false // we can add it later to a custom position if needed
    });

    L.control.zoom({
        position: 'bottomright'
    }).addTo(map);

    // Dimensions of the map image. 
    // We'll use the fo76-composite-map-4k.png image.
    const w = 4356;
    const h = 4356;

    // Define the map bounds
    const bounds = [[0, 0], [h, w]];

    // Add the image overlay
    // Use the newly provided 4k map image
    const image = L.imageOverlay('fo76-composite-map-4k.png', bounds).addTo(map);

    // Fit the map to the image bounds
    map.fitBounds(bounds);

    // Coordinate tracking & Crosshairs
    const coordsDisplay = document.getElementById('coords-display');
    const crosshairH = document.getElementById('crosshair-h');
    const crosshairV = document.getElementById('crosshair-v');
    
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isOptionKeyDown = false;

    // Track mouse movement globally for crosshairs
    document.addEventListener('mousemove', (e) => {
        currentMouseX = e.clientX;
        currentMouseY = e.clientY;
        if (isOptionKeyDown) {
            updateCrosshairs();
            showCrosshairs();
        } else {
            hideCrosshairs();
        }
    });

    // Keydown tracking for Option/Alt key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Alt') {
            isOptionKeyDown = true;
            updateCrosshairs();
            showCrosshairs();
        }
    });

    // Keyup tracking for Option/Alt key
    document.addEventListener('keyup', (e) => {
        if (e.key === 'Alt') {
            isOptionKeyDown = false;
            hideCrosshairs();
        }
    });

    function updateCrosshairs() {
        if (crosshairH && crosshairV) {
            crosshairH.style.top = currentMouseY + 'px';
            crosshairV.style.left = currentMouseX + 'px';
        }
    }

    function showCrosshairs() {
        if (crosshairH && crosshairV) {
            crosshairH.classList.add('visible');
            crosshairV.classList.add('visible');
        }
    }

    function hideCrosshairs() {
        if (crosshairH && crosshairV) {
            crosshairH.classList.remove('visible');
            crosshairV.classList.remove('visible');
        }
    }

    // Map specific tracking for X/Y coordinates
    map.on('mousemove', (e) => {
        if (coordsDisplay) {
            const x = Math.round(e.latlng.lng);
            const y = Math.round(e.latlng.lat);
            coordsDisplay.innerText = `X: ${x} | Y: ${y}`;
        }
    });

    // State for markers
    let markersList = [];

    // Fetch existing markers from backend
    fetch('/api/markers')
        .then(res => res.json())
        .then(data => {
            markersList = data;
            markersList.forEach(addMarkerToMap);
        })
        .catch(err => console.error('Error fetching markers:', err));

    // Handle map clicks to add new markers
    let tempMarker = null;

    map.on('click', (e) => {
        // If there's already a temp marker, remove it
        if (tempMarker) {
            map.removeLayer(tempMarker);
        }

        const lat = e.latlng.lat;
        const lng = e.latlng.lng;

        // Place a temporary marker
        tempMarker = L.marker([lat, lng]).addTo(map);

        // Create a popup with a form to save the marker
        const popupContent = `
            <div class="custom-form">
                <h3>New Location</h3>
                <input type="text" id="marker-name" placeholder="Enter location name..." autocomplete="off">
                <input type="text" id="marker-desc" placeholder="Brief description (optional)" autocomplete="off">
                <button onclick="saveMarker(${lat}, ${lng})">Save Marker</button>
            </div>
        `;

        tempMarker.bindPopup(popupContent).openPopup();

        // Focus the input field after popup opens
        setTimeout(() => {
            const input = document.getElementById('marker-name');
            if (input) input.focus();
        }, 100);

        // Remove temp marker if popup is closed without saving
        tempMarker.on('popupclose', () => {
            if (tempMarker) {
                map.removeLayer(tempMarker);
                tempMarker = null;
            }
        });
    });

    // Function to save marker to backend
    window.saveMarker = (lat, lng) => {
        const nameInput = document.getElementById('marker-name');
        const descInput = document.getElementById('marker-desc');
        
        const name = nameInput.value.trim();
        const desc = descInput.value.trim();

        if (!name) {
            alert('Please enter a location name.');
            return;
        }

        const newMarkerData = {
            name,
            desc,
            lat,
            lng,
            type: 'default' // For future expansion
        };

        fetch('/api/markers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newMarkerData)
        })
        .then(res => res.json())
        .then(savedMarker => {
            // Remove temp marker
            if (tempMarker) {
                map.removeLayer(tempMarker);
                tempMarker = null;
            }
            
            // Add the saved marker to the map properly
            addMarkerToMap(savedMarker);
            markersList.push(savedMarker);
        })
        .catch(err => {
            console.error('Error saving marker:', err);
            alert('Failed to save marker. See console for details.');
        });
    };

    function addMarkerToMap(markerData) {
        const marker = L.marker([markerData.lat, markerData.lng]).addTo(map);
        
        let popupText = `<h3>${markerData.name}</h3>`;
        if (markerData.desc) {
            popupText += `<p>${markerData.desc}</p>`;
        }
        
        marker.bindPopup(popupText);
    }
});
