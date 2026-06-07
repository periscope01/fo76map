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
*Published to `develop` branch on 2026-06-06 19:33 (Local Time)*
- **Updated Base Map:** Switched the underlying map image to `fo76.png` and properly calibrated the coordinate bounds (3277x3277).
- **Marker Deletion:** Implemented the ability to delete existing map markers directly by holding the **Shift** key and clicking on them.
- **Keyboard Zooming:** Added convenient **`+`** and **`-`** keyboard shortcuts for zooming in and out of the map without clicking.
<!-- RECENT_CHANGES_END -->
