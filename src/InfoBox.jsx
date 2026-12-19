import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './InfoBox.css'

export default function InfoBox(){
    let init_url = "https://plus.unsplash.com/premium_photo-1729600377083-bbe558d8b7a6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    let info = {
        city: "Delhi",
        temp: 18.96,
        temp_min: 18.09,
        temp_max: 18.96,
        humidity:45,
        feels_like:18.09,
        weather: "haze"
    };
    return (
        <div className="InfoBox">
            <h1>Weather info- {info.weather}</h1>
        <div className='card-container'>    
        <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                sx={{ height: 140 }}
                image={init_url}
                title="city image"
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">{info.city}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                <p>Temperature: {info.temp}&deg;C</p>
                <p>Min Temperature: {info.temp_min}&deg;C</p>
                <p>Max Temperature: {info.temp_max}&deg;C</p>
                <p>Humidity: {info.humidity}</p>
                <p>The weather can be descirbed as {info.weather} and feels like {info.feels_like}&deg;C</p>
                </Typography>
            </CardContent>
        </Card>
        </div>
        </div>
    )
}