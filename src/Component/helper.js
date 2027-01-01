import clearIcon from "../assets/clear.png";
import cloudsIcon from "../assets/clouds.png";
import drizzleIcon from "../assets/drizzle.png";
import fogIcon from "../assets/fog.png";
import rainIcon from "../assets/rain.png";
import smokeIcon from "../assets/smoke.png";
import snowIcon from "../assets/snow.png";
import stormIcon from "../assets/thunderstorm.png";

export const getData = async (city, updateInfo) => {
    const API_URL = import.meta.env.VITE_API_URL;
    const api_key = import.meta.env.VITE_API_KEY;

    const API = `${API_URL}?q=${city}&appid=${api_key}&units=metric`;
    try{
        let resp = await fetch(API);
        if(!resp.ok) {
            if(resp.status === 404) {
                updateInfo(null);
                return null;
            }
            throw new Error(`HTTP error! Status: ${resp.status}`);
        }
        let jsonRes = await resp.json();
        let result = {
            city: jsonRes.name,
            country: jsonRes.sys.country,
            temperature: jsonRes.main.temp,
            humidity: jsonRes.main.humidity,
            wind: jsonRes.wind.speed,
            pressure: jsonRes.main.pressure,
            feelsLike: jsonRes.main.feels_like,
            weather: jsonRes.weather[0].description,
            weatherMain: jsonRes.weather[0].main,
            longitude: jsonRes.coord.lon, 
            latitude: jsonRes.coord.lat, 
        }
        updateInfo(result);
    } catch(e) {
        return null;
    }
}

export const getIcon = (weatherCondition) => {
    switch (weatherCondition) {
        case "Rain":
            return rainIcon;
        case "Clear":
            return clearIcon;
        case "Clouds":
            return cloudsIcon;
        case "Drizzle":
            return drizzleIcon;
        case "Thunderstorm":
            return stormIcon;
        case "Snow":
            return snowIcon;
        case "Mist":
        case "Fog":
        case "Haze":
            return fogIcon;
        case "Smoke":
        case "Sand":
        case "Dust":
            return smokeIcon;
        default:
            return clearIcon;
   }
}