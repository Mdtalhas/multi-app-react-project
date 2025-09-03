# Multi-App React Project

## Overview

This project is a React-based multi-application interface that includes four distinct apps:

- **Book Finder**: Search books by title using the Open Library API.
- **Weather Now**: Get current weather information for any city using Open-Meteo API.
- **Recipe Ideas**: Find recipes based on ingredients using TheMealDB API.
- **Earthquake Visualizer**: Visualize recent earthquakes worldwide on an interactive map using USGS data and Leaflet.

The apps are accessible via a clean, responsive navbar that works well on desktop and mobile devices.

## Features

- Clean and user-friendly UI with consistent styling and accessible controls.
- Responsive design: adapts layout and controls for mobile, tablet, and desktop screens.
- Dynamic content fetching from public APIs with error handling and loading states.
- Interactive map for earthquake visualization with popups showing detailed info.
- Keyboard accessible inputs and buttons with proper ARIA labels.

## Responsiveness and Mobile Compatibility

- The app uses flexible layouts with CSS Grid and Flexbox.
- Navigation buttons wrap on smaller screens for easy access.
- Inputs and buttons use relative units and minimum sizes for touch friendliness.
- The Earthquake Visualizer map is responsive in width and has a fixed height suitable for tablets and desktops; can be adjusted with CSS media queries.
- Tested on Chrome DevTools device mode and real mobile devices for usability.

## Dependencies

- React
- react-leaflet and leaflet (for map visualization)

### Public APIs:

- Open Library API (Book Finder)
- Open-Meteo API (Weather Now)
- TheMealDB API (Recipe Ideas)
- USGS Earthquake GeoJSON feed (Earthquake Visualizer)

## Notes

- No API keys are required for the used public APIs.
- The project uses functional React components and hooks.
- Styling is done via CSS with CSS variables for easy theming.
- Leaflet icons are fixed for React environment compatibility.