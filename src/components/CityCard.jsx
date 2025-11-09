import { useSelector } from "react-redux";
import { sunriseTime, sunsetTime } from "../helperFunctions/sunrise-setTime";
// import { useEffect, useCallback } from "react";
function CityCard() {
  const { cityName,weatherCode, sunrise, sunset, temp, dayIndex, tempMin, tempMax} = useSelector(
    (state) => state.weather
  );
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

  function weatherEmoji(code) {
    if (code === 0) {
      return "☀️"; // Clear sky
    } else if (code === 1) {
      return "🌤️"; // Mainly clear
    } else if (code === 2) {
      return "⛅"; // Partly cloudy
    } else if (code === 3) {
      return "☁️"; // Overcast
    } else if (code === 45) {
      return "🌫️"; // Fog
    } else if (code === 48) {
      return "🌫️❄️"; // Depositing rime fog
    } else if (code === 51) {
      return "🌦️"; // Light drizzle
    } else if (code === 53) {
      return "🌧️"; // Moderate drizzle
    } else if (code === 55) {
      return "🌧️"; // Dense drizzle
    } else if (code === 56) {
      return "🌧️❄️"; // Light freezing drizzle
    } else if (code === 57) {
      return "🌧️❄️"; // Dense freezing drizzle
    } else if (code === 61) {
      return "🌦️"; // Slight rain
    } else if (code === 63) {
      return "🌧️"; // Moderate rain
    } else if (code === 65) {
      return "🌧️🌧️"; // Heavy rain
    } else if (code === 66) {
      return "🌧️❄️"; // Light freezing rain
    } else if (code === 67) {
      return "🌧️❄️"; // Heavy freezing rain
    } else if (code === 71) {
      return "🌨️"; // Slight snowfall
    } else if (code === 73) {
      return "🌨️🌨️"; // Moderate snowfall
    } else if (code === 75) {
      return "❄️❄️"; // Heavy snowfall
    } else if (code === 77) {
      return "❄️"; // Snow grains
    } else if (code === 80) {
      return "🌦️"; // Slight rain showers
    } else if (code === 81) {
      return "🌧️"; // Moderate rain showers
    } else if (code === 82) {
      return "🌧️🌧️"; // Violent rain showers
    } else if (code === 85) {
      return "🌨️"; // Slight snow showers
    } else if (code === 86) {
      return "❄️❄️"; // Heavy snow showers
    } else if (code === 95) {
      return "🌩️"; // Thunderstorm
    } else if (code === 96) {
      return "⛈️"; // Thunderstorm with hail
    } else if (code === 99) {
      return "⛈️❄️"; // Severe thunderstorm with hail
    } else {
      return "❓"; // Unknown condition
    }
  }
  return (
    <div className="text-base flex flex-col justify-between border border-[#1f2937] h-[40%] rounded-xl bg-[#1e293b]/30 p-5 lg:w-full w-[98%] mx-auto lg:mx-0  mt-5 shadow-lg">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-">
        <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-wider text-white">
          <i className="fa-solid fa-location-dot text-[#4f46e5]"></i> {cityName}
        </h1>
        <p className="lg:text-lg text-gray-400">{weatherConditioner(weatherCode[dayIndex])}</p>
      </div>

      {/* Temperature Section */}
      <div className="flex items-center justify-between mb-">
        <h2 className="lg:text-7xl text-6xl font-bold text-white">{dayIndex === 0 ? temp : ((tempMin[dayIndex] + tempMax[dayIndex])/2).toFixed(1)}°</h2>
        <p className="lg:text-8xl text-7xl">{weatherEmoji(weatherCode[dayIndex])}</p>
      </div>

      {/* Sunrise & Sunset Section */}
      <div className="flex justify-between text-gray-400  mt-">
        <div className="flex flex-col items-start">
          <h3 className="tracking-wide text-sm">Sunrise</h3>
          <span className="text-white font-medium">{sunriseTime(sunrise,dayIndex)}</span>
        </div>
        <div className="flex flex-col items-end">
          <h3 className="tracking-wide text-sm">Sunset</h3>
          <span className="text-white font-medium">{sunsetTime(sunset,dayIndex)}</span>
        </div>
      </div>
    </div>
  );
}
export default CityCard;