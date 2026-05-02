Multi-Sensor Environmental & Security Node — Web Dashboard

Overview

This is a single-page dashboard for viewing sensor readings from a fixed local dataset. The Live Data panel shows Temp, Humidity, Light Level, Gas Level, Distance, and Motion.

Sections

- Home: Project overview with a circuit-style hero panel.
- Full Description: Technical details and wiring overview.
- Live Data: A single fetch button that picks one reading at random from the bundled dataset and updates the cards.

Quick Start

1. Windows: Double-click start.bat in the project folder.
2. macOS/Linux: Run a local server from the project folder, for example:

   ```bash
   python3 -m http.server 8000
   ```

3. Open http://localhost:8000 in your browser, or open index.html directly.

Project Files

- index.html — Main SPA layout
- styles.css — Dashboard styling
- app.js — Routing and sensor-data updates
- config.example.js — Left in place for future integration work
- start.bat — Windows start script

Notes

- The fetch button pulls from the bundled readings array and updates the display immediately.
- Motion values are shown as YES or NO.
- The project no longer uses the old mock/Firebase mode switch in the live view.
