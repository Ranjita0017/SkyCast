import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

import './InfoBox.css'

export default function InfoBox({info}){
    let init_url ="https://plus.unsplash.com/premium_photo-1729600377083-bbe558d8b7a6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    let cold_url ="https://images.unsplash.com/photo-1548097160-627fd636ee56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    let hot_url="https://images.unsplash.com/photo-1474174444668-bfc40156c277?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    let rainy_url="https://images.unsplash.com/photo-1576514864427-f0809d2b66eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    return (
        <div className="InfoBox">
        <div className='card-container'>    
        <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                sx={{ height: 140 }}
                image={info.humidity>90? rainy_url: info.temp>15? hot_url:cold_url}
                title="city image"
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">{info.city}&nbsp;
                {info.humidity>90? <ThunderstormIcon/>: info.temp>15? <SunnyIcon/>:<AcUnitIcon/>}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                <p>Temperature: {info.temp}&deg;C</p>
                <p>Min Temperature: {info.tempMin}&deg;C</p>
                <p>Max Temperature: {info.tempMax}&deg;C</p>
                <p>Humidity: {info.humidity}</p>
                <p>The weather can be descirbed as {info.weather} and feels like {info.feelsLike}&deg;C</p>
                </Typography>
            </CardContent>
        </Card>
        </div>
        </div>
    )
}