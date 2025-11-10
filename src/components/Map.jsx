/* eslint-disable react/prop-types */
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvent,
} from "react-leaflet";
import { useDispatch, useSelector } from "react-redux";
import {
  airQualityLoaded,
  loaded,
  loading,
  setError,
  setValue,
  weatherLoaded,
} from "../redux/reducers/weatherSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import LoaderScreen from './LoaderScreen'
import Error from "./Error";
import WeatherInfoNav from "./WeatherInfoNav";

export async function getDataWithGeolocation(lat, lng, dispatch, navigate) {
  // const date = new Date();
  // const time = date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
  // console.log(time);
  try {
    dispatch(loading());
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m&hourly=precipitation_probability,,wind_speed_10m,relative_humidity_2m,temperature_2m&timezone=auto`
    );

    const airQualityRes = await fetch(
      `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&hourly=pm2_5,uv_index&timezone=auto`
    );
    const placeRes = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
    );
    const placeData = await placeRes.json();
      const place =
        placeData.address.suburb ||
        placeData.address.village ||
        placeData.address.town ||
        placeData.address.city ||
        placeData.address.state_district ||
        placeData.address.county;

console.log(place)
    const weatherData = await weatherRes.json();
    console.log('weatber',weatherData);

    const airQualityData = await airQualityRes.json();
    console.log(airQualityData);
    dispatch(loaded({ cityName: place, lat: lat, lng: lng }));
    dispatch(weatherLoaded({ weatherObject: weatherData }));
    dispatch(airQualityLoaded({ airObject: airQualityData }));
    navigate(`?search=${place}&lat=${lat}&lng=${lng}`, { replace: true });
  } catch (err) {
    console.error(err);
  } finally {
    console.log("finished");
  }
}
export function getGeoLocation(dispatch,navigate) {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        console.log('sucess')
        getDataWithGeolocation(lat, lng, dispatch, navigate);
      },
      (error) => {
        console.log(error);
      },
      { enableHighAccuracy: true }
    );
  } else {
    alert(
      "unable to get weather with your current location, please search for a place"
    );
  }
}

function Map() {
  const { lat, lng, cityName, value,  temp, isLoading, isError, dayIndex, weatherCode } = useSelector((state) => state.weather);
  // const [value,setValue] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
    <div className={`h-screen relative `}>
      {isLoading && <LoaderScreen />}
      {isError && <Error />}
      <WeatherInfoNav />
      <div className={isLoading || isError ? "blur-sm" : ""}>
        <MapContainer
          // center={[lat || 22.8356, lng || 74.256]}
          center={[lat || 22.8356, lng || 74.256]}
          zoom={13}
          scrollWheelZoom={true}
          className={`h-[90vh] ${isLoading ? "blur-sm" : ""}`}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.fr/hot/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[lat || 22.8356, lng || 74.256]}>
            <Popup>
              Place: {cityName || "Dahod"} <br /> Weather:{" "}
              {weatherConditioner(weatherCode[dayIndex]) || "unknown"} <br />{" "}
              Temperature: {temp}°.
            </Popup>
          </Marker>
          <Click />
          <SetView lat={lat || 22.8356} lng={lng || 74.256} />
        </MapContainer>
      </div>
      <button
        onClick={() => getGeoLocation(dispatch,navigate,value)}
        className="bg-amber-400 flex items-center gap-3 hover:bg-amber-500 transition-all duration-300 absolute 
        bottom-10 tracking-widest lg:left-[80%] left-[55%] z-[999] py-3 px-5 rounded-xl lg:text-2xl text-sm truncate"
      >
        <i className="fa-solid fa-location-crosshairs"></i> Get Weather
      </button>
    </div>
  );
}

function Click() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (lat, lng) => {
    try {
      dispatch(loading());

      // Fetch place name
      const placeRes = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const placeData = await placeRes.json();
      console.log(placeData)
      // Fetch weather data
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m&hourly=precipitation_probability,,wind_speed_10m,relative_humidity_2m,temperature_2m&timezone=auto`
      );

      const airQualityRes = await fetch(
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&hourly=pm2_5,uv_index&timezone=auto`
      );

      const weatherData = await weatherRes.json();
      const airQualityData = await airQualityRes.json();
      const place = placeData.address.suburb || placeData.address.village || placeData.address.town || placeData.address.city || placeData.address.state_district || placeData.address.county;

      dispatch(
        loaded({
          cityName: place,
          lat: lat,
          lng: lng,
        })
      );
      dispatch(weatherLoaded({ weatherObject: weatherData }));
      dispatch(airQualityLoaded({ airObject: airQualityData }));
      dispatch(setValue({value: place}))
      navigate(`?search=${placeData.address.city}&lat=${lat}&lng=${lng}`, {
        replace: true,
      });
    } catch (err) {
      dispatch(setError());
      console.error(err);
    }
  };

  useMapEvent({
    click: (e) => {
      handleSubmit(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}

function SetView({lat,lng}){
  let map = useMap();
  useEffect(function(){
    if(lat && lng){
    map.setView([lat, lng]);
    }
  },[lat,lng,map]);
  
  return null;
}

export default Map;
