# CloudPoint

A React-based weather application that lets users search for a city and view its current weather conditions along with an interactive map showing the city's location. Built with React, Vite, Material UI, and MapTiler.

## What it does

1. Loads the weather for Mumbai when the application starts.
2. Allows users to search for another city and retrieve its current weather information.
3. Displays temperature, feels-like temperature, humidity, pressure, wind speed, and weather conditions.
4. Shows weather icons based on the current weather condition.
5. Displays an interactive MapTiler map with a marker at the searched city's coordinates.
6. Shows validation and error messages for empty or unrecognized city searches.

## Tech stack

- **Frontend:** React 19, JavaScript
- **Build tool:** Vite
- **UI:** Material UI (MUI), Emotion
- **Maps:** MapTiler SDK
- **Weather data:** REST weather API

## Project structure

```text
CloudPoint/
├── public/                 Static public assets
├── src/
│   ├── assets/              Weather condition icons and images
│   ├── Component/
│   │   ├── helper.js        Weather API request and icon selection
│   │   ├── InfoBox.jsx       Weather details display
│   │   ├── Map.jsx           MapTiler map and location marker
│   │   ├── SearchBox.jsx     City search form
│   │   ├── WeatherApp.jsx    Main weather application component
│   │   └── *.css             Component styles
│   ├── App.jsx               Root application component
│   ├── App.css               Root styles
│   ├── index.css             Global styles
│   └── main.jsx              React application entry point
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Notes

- The application displays current weather data, not a multi-day forecast.
- The default city loaded when the app starts is Mumbai.
- A valid MapTiler API key is required for the interactive map to load.
