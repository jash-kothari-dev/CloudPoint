import "./WeatherIcon.css";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { getIcon } from "./helper";
import { useContext } from 'react';
import { MyContext } from '../context/MyContext';

export default function WeatherIcon() {
    const { weatherData } = useContext(MyContext);
    const currentIcon = getIcon(weatherData.weatherMain);

    return (
        <div className='weatherIcon'>
            <Grid container justifyContent={"center"} alignItems={"center"}>

                <Grid size={{xs: 3, sm: 3, md: 2, lg: 1, xl: 1}}>
                    <Box
                        sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center',
                            '& > :not(style)': {
                                width: "100%",
                                height: "100%",
                            },
                        }}
                    >
                        <Paper className='paperElement' elevation={2} 
                            sx={{borderRadius: "1rem", backgroundColor: "#F5F5F5", display: 'flex', justifyContent: 'center', alignItems: 'center', padding: "0.5rem"}}>
                            <Box
                                component="img"
                                src={currentIcon}
                                alt="Clear Weather Icon"
                                sx={{
                                    height: '100%',
                                    width: '100%',
                                    objectFit: 'cover',
                                }}
                                className='boxElement'
                            />
                        </Paper>
                    </Box>                    
                </Grid>

            </Grid>
        </div>
    )
}