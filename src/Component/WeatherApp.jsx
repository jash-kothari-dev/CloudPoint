import SearchBox from "./SearchBox.jsx"
import InfoBox from "./InfoBox.jsx"
import WeatherIcon from "./WeatherIcon.jsx"
import { useState } from 'react';
import Grid from '@mui/material/Grid';
import "./WeatherApp.css"
import Alert from '@mui/material/Alert';

export default function WeatherApp() {
    let [weatherData, setWeatherData] = useState({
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

    let [isValid, setIsValid] = useState(true);
    let updateInfo = (result) => {
        if(!result) {
            setIsValid(false);
            return;
        }
        setWeatherData(result);
        setIsValid(true);
    }

    return (
    <div className="WeatherApp">

        <Grid container justifyContent={"center"} alignItems={"center"}>
            {(!isValid) ? <Grid size={{xl: 4,lg: 4, md: 6, sm: 6, xs: 8}} sx={{marginBottom: '2rem'}}>
                <Alert variant="filled" severity="error" sx={{fontSize: '1.1rem', alignItems: "center"}}>No such place found.</Alert>
                </Grid> : null}
            <Grid size={{xs: 12}}><WeatherIcon weather={weatherData.weatherMain}/></Grid>      
            <Grid size={{xl: 8,lg: 8, md: 10, sm: 10, xs: 12}}><SearchBox updateInfo={updateInfo} /></Grid>
            <Grid size={{xl: 8,lg: 8, md: 10, sm: 10, xs: 12}}><InfoBox info={weatherData} /></Grid>
        </Grid>
        
    </div>
    );
}