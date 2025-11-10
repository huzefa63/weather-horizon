/* eslint-disable react/no-unescaped-entities */
import CityCard from './CityCard';
import CityInfoCard from './CityInfoCard';
import CityMap from './CityMap';
import WeatherInfoNav from './WeatherInfoNav';
import LineGraph from './LineChart';
import BarGraph from './BarChart';
import LoaderScreen from './LoaderScreen';
import StartSearch from './StartSearch';
import { useDispatch, useSelector } from 'react-redux';
import Error from './Error';
import { WiCloudyWindy } from 'react-icons/wi';
import { LuDroplets } from 'react-icons/lu';
import { FaWind } from 'react-icons/fa';
import { MdOutlineSpeed } from 'react-icons/md';
import { TbUvIndex } from 'react-icons/tb';

import {
  WiDaySunny,
  WiDayCloudy,
  WiCloud,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiSleet,
  WiShowers,
} from "react-icons/wi";
import { LuCloudDrizzle } from "react-icons/lu"; // drizzle outline
import { LuCloudRain } from "react-icons/lu";
import { LuCloudLightning } from "react-icons/lu";
import { LuCloudSnow } from "react-icons/lu";
import { LuCloudFog } from "react-icons/lu";
import { LuSun } from "react-icons/lu";
import { useEffect } from 'react';
import { getGeoLocation } from './Map';
import { useNavigate } from 'react-router-dom';
function WeatherInfo() {
  const {
    cityName,
    isLoading,
    isError,
    airQuality,
    uvIndex,
    humidity,
    windSpeed,
    dayIndex,
    weatherCode,
    temp,
    tempMin,
    tempMax,
    value
  } = useSelector((state) => state.weather);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if(cityName) return;
    getGeoLocation(dispatch,navigate);
  }, [dispatch,navigate])
  const date = new Date();
  date.setDate(date.getDate() + dayIndex);
  let modifiedDate = date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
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
  function weatherIcon(code, size = 72, color = "#D4EBF8") {
    const style = { fontSize: size, color };

    if (code === 0) {
      return <LuSun style={style} title="Clear Sky" />;
    } else if (code === 1) {
      return <WiDaySunny style={style} title="Mainly Clear" />;
    } else if (code === 2) {
      return <WiDayCloudy style={style} title="Partly Cloudy" />;
    } else if (code === 3) {
      return <WiCloud style={style} title="Overcast" />;
    } else if (code === 45 || code === 48) {
      return <LuCloudFog style={style} title="Fog" />;
    } else if (code === 51 || code === 53 || code === 55) {
      return <LuCloudDrizzle style={style} title="Drizzle" />;
    } else if (code === 56 || code === 57) {
      return <WiSleet style={style} title="Freezing Drizzle" />;
    } else if (code === 61 || code === 63 || code === 65) {
      return <LuCloudRain style={style} title="Rain" />;
    } else if (code === 66 || code === 67) {
      return <WiSleet style={style} title="Freezing Rain" />;
    } else if (code === 71 || code === 73 || code === 75 || code === 77) {
      return <LuCloudSnow style={style} title="Snow" />;
    } else if (code === 80 || code === 81 || code === 82) {
      return <WiShowers style={style} title="Rain Showers" />;
    } else if (code === 85 || code === 86) {
      return <WiSnow style={style} title="Snow Showers" />;
    } else if (code === 95) {
      return <LuCloudLightning style={style} title="Thunderstorm" />;
    } else if (code === 96 || code === 99) {
      return <WiThunderstorm style={style} title="Severe Thunderstorm" />;
    } else {
      return <WiCloud style={style} title="Unknown" />;
    }
  }

   return (
     <div
       className={`h-screen bg-cover bg-opacity-50 overflow-auto  flex flex-col`}
     >
       <WeatherInfoNav />
       {isError && <Error />}
       {isLoading && <LoaderScreen />}
       {!isLoading && !cityName && (
         <StartSearch>
           {" "}
           <p className="text-3xl"> 🔍 Search Today's Weather </p>{" "}
         </StartSearch>
       )}
       {/* {cityName && !isLoading && (
         <>
           {" "}
           <div className="flex flex-col lg:flex-row justify-around  lg:h-[90vh] ">
             <div className="lg:w-1/2 w-full px-3 lg:px-0">
               <CityCard />
               <CityInfoCard />
             </div>

             <div className="lg:w-[45%] h-[300px] lg:h-[98%] flex flex-col gap-2">
               <LineGraph />
               <div className="w-full opacity-90 flex-grow rounded-xl overflow-hidden hidden lg:block">
                 <CityMap />
               </div>
             </div>
           </div>
           
             <BarGraph />
           
         </>
       )} */}
       {cityName && !isLoading && (
         <>
           {" "}
           <div className="flex justify-between">
             <div className="ml-16 flex flex-col items-start">
               {weatherIcon(weatherCode)}
               <div className="ml-3 flex flex-col items-start">
                 <p className="text-lg tracking-wider">
                   {weatherConditioner(weatherCode[dayIndex])} in Dahod
                 </p>
                 {/* <p className="text-sm mt-1">in Dahod</p> */}
                 <p className="text-6xl font-bold mt-3">
                   {dayIndex === 0
                     ? temp
                     : ((tempMin[dayIndex] + tempMax[dayIndex]) / 2).toFixed(1)}
                   °C
                 </p>
                 <p className="text-xs mt-4 tracking-widest font-semibold">
                   {modifiedDate.replace(",", " ,")}
                 </p>
               </div>
             </div>
             <div className="mr-16 mt-5 space-y-4">
               <div className="text-sm text-left flex gap-8">
                 <LuDroplets className="text-4xl opacity-80" />
                 <div>
                   <p className="opacity-80 text-xl font-light">Humidity</p>
                   <p className="text-2xl font-bold">
                     {humidity?.[dayIndex * 24]}%
                   </p>
                 </div>
               </div>
               <div className="text-sm text-left flex gap-8">
                 <FaWind className="text-4xl opacity-80" />
                 <div>
                   <p className="opacity-80 text-xl font-light">Air Quality</p>
                   <p className="text-2xl font-bold">
                     {airQuality?.[dayIndex * 24] || "Not available"}
                   </p>
                 </div>
               </div>
               <div className="text-sm text-left flex gap-8">
                 <MdOutlineSpeed className="text-4xl opacity-80" />
                 <div>
                   <p className="opacity-80 text-xl font-light">Wind speed</p>
                   <p className="text-2xl font-bold">
                     {windSpeed?.[dayIndex * 24]} km/h
                   </p>
                 </div>
               </div>
               <div className="text-sm text-left flex gap-8">
                 <TbUvIndex className="text-4xl opacity-80" />
                 <div>
                   <p className="opacity-80 text-xl font-light">UV index</p>
                   <p className="text-2xl font-bold">
                     {uvIndex?.[dayIndex * 24] ?? "Not available"}
                   </p>
                 </div>
               </div>
             </div>
           </div>
           <div className="w-full flex-1 flex items-end">
             <BarGraph />
           </div>{" "}
         </>
       )}
     </div>
   );
}

export default WeatherInfo