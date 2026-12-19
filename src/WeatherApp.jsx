import './WeatherApp.css'
import SearchBox from './SearchBox.jsx'
import InfoBox from './InfoBox.jsx'
import { useState } from 'react'
export default function WeatherApp(){
    let [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        temp: 18.96,
        tempMin: 18.09,
        tempMax: 18.96,
        humidity:45,
        feelsLike:18.09,
        weather: "haze"
    })

    let updateInfo = (result)=>{
        setWeatherInfo(result);
    }
    return(
        <div className="weather">
            <h1>SkyCast</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}