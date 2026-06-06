# Fallout 76 Map Explorer

A lightweight Node.js/Express web application that renders a high-resolution, interactive map of the Fallout 76 wasteland using Leaflet.js. It features local marker persistence, coordinate tracking, custom crosshair cursors, and a sleek dark-mode UI.

## Getting Started

### Prerequisites
- Node.js installed on your machine.

### Installation
1. Clone the repository and navigate into the project directory.
2. Install the required dependencies:
   ```bash
   npm install
   ```

### Running the App
Start the Express development server by running:
```bash
node server.js
```
Then, open your web browser and navigate to **[http://localhost:3000](http://localhost:3000)** to view and interact with the map.

---

## Recent Changes

*Update this section each time you commit new features to the branch.*

<!-- RECENT_CHANGES_START -->
- **Updated Base Map:** Replaced placeholder with the 4k composite map (`fo76-composite-map-4k.png`) and updated Leaflet coordinate bounds.
- **Coordinate Tracking:** Added a dynamic X/Y coordinate display box to the header that tracks mouse movements across the map.
- **Precision Cursor:** Overrode the default grabbing hand with a custom CSS precision crosshair, and added full-screen dashed white crosshair lines that appear when holding the Option (Alt) key.
<!-- RECENT_CHANGES_END -->
