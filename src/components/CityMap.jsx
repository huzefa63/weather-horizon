import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet"
import { useSelector } from "react-redux";

function CityMap() {
  const {lat,lng,cityName,dayIndex,weatherCode} = useSelector((state)=>state.weather);
const position = [lat,lng];
function weatherConditioner(code) {
  if (code === 0) {
    return "Feels like a clear sky";
  } else if (code === 1) {
    return "Feels like it's mainly clear";
  } else if (code === 2) {
    return "Feels like a partly cloudy day";
  } else if (code === 3) {
    return "Feels like an overcast sky";
  } else if (code === 45) {
    return "Feels like it's foggy";
  } else if (code === 48) {
    return "Feels like depositing rime fog";
  } else if (code === 51) {
    return "Feels like light drizzle";
  } else if (code === 53) {
    return "Feels like moderate drizzle";
  } else if (code === 55) {
    return "Feels like dense drizzle";
  } else if (code === 56) {
    return "Feels like light freezing drizzle";
  } else if (code === 57) {
    return "Feels like dense freezing drizzle";
  } else if (code === 61) {
    return "Feels like slight rain";
  } else if (code === 63) {
    return "Feels like moderate rain";
  } else if (code === 65) {
    return "Feels like heavy rain";
  } else if (code === 66) {
    return "Feels like light freezing rain";
  } else if (code === 67) {
    return "Feels like heavy freezing rain";
  } else if (code === 71) {
    return "Feels like slight snowfall";
  } else if (code === 73) {
    return "Feels like moderate snowfall";
  } else if (code === 75) {
    return "Feels like heavy snowfall";
  } else if (code === 77) {
    return "Feels like snow grains";
  } else if (code === 80) {
    return "Feels like slight rain showers";
  } else if (code === 81) {
    return "Feels like moderate rain showers";
  } else if (code === 82) {
    return "Feels like violent rain showers";
  } else if (code === 85) {
    return "Feels like slight snow showers";
  } else if (code === 86) {
    return "Feels like heavy snow showers";
  } else if (code === 95) {
    return "Feels like a thunderstorm";
  } else if (code === 96) {
    return "Feels like a thunderstorm with hail";
  } else if (code === 99) {
    return "Feels like a severe thunderstorm with hail";
  } else {
    return "Unknown weather condition";
  }
}
    return (
         <MapContainer
                  center={position}
                  zoom={13}
                  scrollWheelZoom={true}
                  className="h-full brightness-[70%]"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.fr/hot/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={position}>
                    <Popup>
                     {cityName} <br />
                     weather: {weatherConditioner(weatherCode[dayIndex])}
                    </Popup>
                  </Marker>
                </MapContainer>
    )
}
export default CityMap
