import "./SearchBox.css";
import { useContext, useEffect } from 'react';
import { MyContext } from '../context/MyContext';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import { getData } from './helper';

export default function SearchBox() {
    const {weatherData, setWeatherData, city, setCity, isValid, setIsValid} = useContext(MyContext);

    let updateInfo = (result) => {
        if(!result) {
            setIsValid(false);
            setCity("Mumbai");
            return;
        }
        setWeatherData(result);
        setIsValid(true);
    }

    useEffect(() => {
        getData(city, updateInfo);
    }, []);

    const handleInput = (event) =>{
        setCity(event.target.value);
    }

    const handleClick = (event) => {
        if(!city || city.trim() === "") {
            // setIsValid(false);
            // event.preventDefault();
            return;
        }
        event.preventDefault();
        getData(city, updateInfo);
        setCity(city.trim());
    }

    return(
        <div className='searchBox'>
            <Grid container justifyContent={"center"} alignItems={"center"}>
                <Grid size={{xl: 8, lg: 8, md: 10, sm: 12, xs: 12}} sx={{color: "#4A4036"}}>
                    <h1>Check the <span style={{color: "#E89D4B"}}>Weather</span></h1>
                </Grid>
                <Grid size={{xl: 8, lg: 8, md: 10, sm: 12, xs: 12}}>
                    <p>Explore forecasts with a cozy, lifestyle-focused touch.</p>
                </Grid>
                <Grid size={{xl: 8, lg: 8, md: 10, sm: 12, xs: 12}}>
                    {/* <form onSubmit={handleSubmit}> */}
                        <Grid container rowSpacing={2} justifyContent={"center"} alignItems={"center"}>
                            <Grid size={12}>
                                <TextField
                                    id="city"
                                    placeholder='Search City'
                                    variant="standard"
                                    value={city}
                                    onChange={handleInput}
                                    fullWidth
                                    InputProps={{ 
                                        disableUnderline: true,
                                        sx: {
                                            backgroundColor: '#F9F4ED',
                                            borderRadius: '1.3rem',
                                            padding: '1rem 2rem',
                                            marginTop: 0,
                                        }    
                                    }}/>
                            </Grid>
                            { (!isValid) ? ( <Grid size={12}>
                                <Alert severity="error" color='#E4DACD' sx={{fontWeight: 600, fontSize: '1.1rem', alignItems: "center"}}>Enter a city.</Alert>
                                </Grid> ) : null}
                            <Grid size={12}>
                                <Button variant="contained" size='large' className='button' type="submit" onClick={handleClick}
                                    startIcon={<SearchIcon fontSize="large" sx={{ stroke: "#ffffff", strokeWidth: 1.5 }} />}  >
                                        Find Forecast
                                </Button>
                            </Grid>
                        </Grid>
                    {/* </form> */}
                </Grid>
            </Grid>
        </div>
    )
}