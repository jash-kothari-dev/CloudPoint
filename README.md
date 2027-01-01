# CloudPoint

CloudPoint is a React-based weather application that allows users to search for a city and view its current weather conditions along with an interactive map showing the city's location. Built with React, Vite, Material UI, and MapTiler.

## What it does

1. Loads the weather information for Mumbai when the application starts.
2. Allows users to search for another city and retrieve its current weather details.
3. Displays the city's temperature, feels-like temperature, humidity, atmospheric pressure, wind speed and weather conditions.
4. Shows a weather icon based on the current weather condition.
5. Displays an interactive MapTiler map centered on the searched city's coordinates, with a location marker.
6. Handles empty or unrecognized city searches with validation and error messages.

## Tech stack

- **Frontend:** React 19, JavaScript
- **Build tool:** Vite
- **UI:** Material UI (MUI), Emotion
- **Maps:** MapTiler SDK
- **Weather data:** OpenWeather API
- **Styling:** CSS

## Notes

- The application displays current weather information, not a multi-day forecast.
- Mumbai is the default city loaded when the application starts.
- Weather values are requested using metric units.
- A valid MapTiler API key is required for the interactive map to load.
- Weather data is fetched from the OpenWeather API using the endpoint and API key supplied through Vite environment variables.
