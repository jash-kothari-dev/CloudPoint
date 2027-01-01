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
    const API_KEY = import.meta.env.VITE_API_KEY;
    const GEO_API = import.meta.env.VITE_GEO_API;
    
    const geoAPI = `${GEO_API}?q=${city}&limit=1&appid=${API_KEY}`; // geocoding api
    try {
        // first getting coordinates of entered city by geocoding api
        const geoInfo = await fetch(geoAPI);
        if(!geoInfo.ok) {
            if(geoInfo.status === 404) {
                updateInfo(null);
                return null;
            }
            throw new Error(`HTTP error! Status: ${geoInfo.status}`);
        }
        const ans = await geoInfo.json();
        const coord = ans[0];
        
        // now using the coordinates fetched to get the weather data using the weather api
        const API = `${API_URL}?lat=${coord.lat}&lon=${coord.lon}&appid=${API_KEY}&units=metric`;   // weather api
        
        let resp = await fetch(API);
        let jsonRes = await resp.json();
        let result = {
            city: city,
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