import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import CompressIcon from '@mui/icons-material/Compress';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import Grid from '@mui/material/Grid';
import "./infoBox.css"
import Map from "./Map.jsx";

export default function InfoBox({info}) {
    const currentDateAndTime = new Date();
    const dateAndTime = currentDateAndTime.toDateString() + ", " + currentDateAndTime.toLocaleTimeString();

    return (
        <div className='infoBox'>

            <Grid container columnSpacing={1.1} alignItems='stretch' justifyContent={"center"}>

                <Grid item size={{xs: 12, sm: 12, md: 12, lg: 5, xl: 5}}> 
                    <Card className='map-card'>
                        <CardActionArea>
                            <div className='map-part'>
                                <Map info={info}/> 
                            </div>
                        </CardActionArea>
                    </Card>
                </Grid>
                
                <Grid item size={{xs: 12, sm: 12, md: 12, lg: 7, xl: 7}}>
                    <Card className='infoBox-card'>
                        <CardActionArea>
                            <CardContent className='innerBox'>

                                <Grid size={12}>
                                    <Typography gutterBottom variant="h1" className='countryName' component="div"> {info.city + ","} {info.country} </Typography>
                                </Grid>
                                <Grid size={12}>
                                    <Typography variant="body2" className='dateAndTime'> {dateAndTime} </Typography>
                                </Grid>

                                <div style={{ marginBottom: "2rem" }}>
                                    <Grid container columnSpacing={4.5}>
                                        <Grid size={{xl: 7, lg: 7, md: 12, sm: 12, xs: 12}}>
                                            <Typography variant="h1" className='temperature' component="span"> {Math.floor(info.temperature)}&deg; </Typography> 
                                        </Grid>
                                        <Grid size={{xl: 5, lg: 5, md: 12, sm: 12, xs: 12}} sx={{alignSelf: "center"}}>
                                            <Typography variant="h4" sx={{ color: '#E89F4C', fontWeight: 700, fontSize: '2.5rem' }} component="span"> {info.weather.charAt(0).toUpperCase() + info.weather.slice(1)} </Typography><br />
                                            <Typography variant="body2" sx={{ color: '#4A4036', fontSize: '1.1rem', fontWeight: 600, opacity: 0.7 }} component="span" > &nbsp;Feels Like {info.feelsLike}&deg; </Typography>
                                        </Grid>
                                    </Grid>
                                </div>

                                <div className='weatherOptions'>
                                    <Grid container columnSpacing={{xl: 2, lg: 2, md: 9, sm: 6}} rowSpacing={2}>
                                        
                                        <Grid item size={{xl: 4, lg: 4, md: 4, sm: 6, xs: 8}}>
                                            <CardContent className='smallBox'>
                                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                    <WaterDropIcon style={{color:'#3B82F6'}} />&nbsp;
                                                    <Typography variant="body2" style={{ color: '#4A4036', fontSize: '0.8rem', fontWeight: 800, opacity: 0.8 }}>HUMIDITY</Typography>
                                                </span>
                                                <Typography variant="h5" component="div" color='#4A4036' textAlign="center" fontSize='1.2rem' fontWeight='800' >{info.humidity + "%"}</Typography>
                                            </CardContent>
                                        </Grid>
                                        <Grid item size={{xl: 4, lg: 4, md: 4, sm: 6, xs: 8}}>
                                            <CardContent className='smallBox'>
                                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                    <CompressIcon style={{color:'#F98736'}} />&nbsp;
                                                    <Typography variant="body2" style={{ color: '#4A4036', fontSize: '0.8rem', fontWeight: 800, opacity: 0.8 }}>PRESSURE</Typography>
                                                </span>
                                                <Typography variant="h5" component="div" color='#4A4036' textAlign="center" fontSize='1.2rem' fontWeight='800'>{info.pressure}</Typography>
                                            </CardContent>
                                        </Grid>
                                        <Grid item size={{xl: 4, lg: 4, md: 4, sm: 6, xs: 8}}>
                                            <CardContent className='smallBox'>
                                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                    <AirIcon style={{color:'#989CA4'}} />&nbsp;
                                                    <Typography variant="body2" style={{ color: '#4A4036', fontSize: '0.8rem', fontWeight: 800, opacity: 0.8 }}>WIND</Typography>
                                                </span>
                                                <Typography variant="h5" component="div" color='#4A4036' textAlign="center" fontSize='1.2rem' fontWeight='800'>{info.wind} 
                                                    <span style={{fontSize:'0.9rem', fontWeight:'500'}}>mph</span></Typography>
                                            </CardContent>
                                        </Grid>

                                    </Grid>
                                </div>

                            </CardContent>
                        </CardActionArea>
                    </Card>

                </Grid>
            </Grid>
        </div>
    )
}