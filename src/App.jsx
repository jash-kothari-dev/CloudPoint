import { useState } from "react";
import WeatherApp from "./Component/WeatherApp";
import { MyContext } from "./context/MyContext";

function App() {
  const [city, setCity] = useState("Mumbai");
  const [weatherData, setWeatherData] = useState({
      city: "",
      temperature: null,
      humidity: null,
      wind: null,
      pressure: null,
      feelsLike: null,
      weather: "",
      weatherMain: "",
      longitude: null,
      latitude: null,
  });
  const [isValid, setIsValid] = useState(true);

  const providerValues = {
    city, setCity,
    weatherData, setWeatherData,
    isValid, setIsValid,
  }

  return (
    <MyContext value={providerValues}>
      <WeatherApp />
    </MyContext>
  )
}

export default App;