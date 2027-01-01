import "./WeatherApp.css";
import { useContext } from 'react';
import { MyContext } from "../context/MyContext.jsx";
import SearchBox from "./SearchBox.jsx"
import InfoBox from "./InfoBox.jsx"
import WeatherIcon from "./WeatherIcon.jsx"
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';

export default function WeatherApp() {
    const {isValid, setIsValid} = useContext(MyContext);

    const handleAlertClose = () => {
        setIsValid(true);
    }

    return (
    <div className="WeatherApp">

        <Grid container justifyContent={"center"} alignItems={"center"}>
            {(!isValid) ? <Grid size={{xl: 4,lg: 4, md: 6, sm: 6, xs: 8}} sx={{marginBottom: '2rem'}}>
                <Alert variant="filled" severity="error" onClose={handleAlertClose} sx={{fontSize: '1.1rem', alignItems: "center"}}>No such place found.</Alert>
                </Grid> : null}
            <Grid size={{xs: 12}}><WeatherIcon/></Grid>      
            <Grid size={{xl: 8,lg: 8, md: 10, sm: 10, xs: 12}}><SearchBox/></Grid>
            <Grid size={{xl: 8,lg: 8, md: 10, sm: 10, xs: 12}}><InfoBox/></Grid>
        </Grid>
        
    </div>
    );
}