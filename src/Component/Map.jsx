import { useRef, useEffect, useContext } from 'react';
import * as maptilersdk from '@maptiler/sdk';
import "@maptiler/sdk/dist/maptiler-sdk.css";
import './Map.css';
import { MyContext } from '../context/MyContext';

export default function Map() { 
    const { weatherData } = useContext(MyContext);

    const mapContainer = useRef(null); 
    const map = useRef(null); 
    const coord = { lng: weatherData.longitude, lat: weatherData.latitude }; 
    const zoom = 11; 
    maptilersdk.config.apiKey = import.meta.env.VITE_MAPTILER; 

    useEffect(() => { 
        map.current = new maptilersdk.Map({ 
            container: mapContainer.current, 
            style: maptilersdk.MapStyle.STREETS, 
            center: [coord.lng, coord.lat], zoom: zoom 
        });     
        
        new maptilersdk.Marker({color: "#FF0000"}) 
            .setLngLat([coord.lng, coord.lat]) 
            .addTo(map.current); 
    
    }, [coord.lng, coord.lat, zoom]);
        
    return ( 
        <> 
            <div className="map-wrap"> 
                <div ref={mapContainer} className="map"/> 
            </div> 
        </>
    );
}