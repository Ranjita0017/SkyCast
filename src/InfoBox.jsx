import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './InfoBox.css'

export default function InfoBox({info}){
    let init_url = "https://plus.unsplash.com/premium_photo-1729600377083-bbe558d8b7a6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    return (
        <div className="InfoBox">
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