import WeatherCard from "./WeatherCard";
import styles from "./Weekly.module.css";
import WeeklyCharts from "./WeeklyCharts";
import StartSearch from "./StartSearch";
import { useSelector } from "react-redux";
import WeatherInfoNav from "./WeatherInfoNav";
import LoaderScreen from './LoaderScreen';
import Error from "./Error";

function Weekly() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { cityName, isLoading, isError, tempMin, tempMax, dailyTime, dailySunrise, dailySunset, dailyWeatherCode } = useSelector((state) => state.weather);
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  let weekly = [];

  function sunRiseTime(dailySunrise) {
    const time = dailySunrise?.split("T")[1];
    const hour = time?.split(":")[0];
    const minute = time?.split(":")[1];
    const hourInNumber = Number(hour);
    const finalHour = hourInNumber > 12 ? hourInNumber - 12 : hourInNumber;
    const AmorPm = hourInNumber >= 12 ? "PM" : "AM";

    const formattedHour = finalHour < 10 ? `${finalHour}` : `${finalHour}`; // Add leading zero if hour < 10
    const formattedTime = `${formattedHour}:${minute}`;

    return `${formattedTime} ${AmorPm}`;
  }




  for(let i=0; i<=6;i++){
    let date = new Date(dailyTime[i]);
    let dayOfWeek = date.getDay();
    weekly.push({day:daysOfWeek[dayOfWeek], temp: ((tempMin[i] + tempMax[i]) / 2).toFixed(1), icon:weatherEmoji(dailyWeatherCode[i]),sunRise:sunRiseTime(dailySunrise[i]), sunSet: sunRiseTime(dailySunset[i]) , date: dailyTime[i]});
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
    return "❄️"; // Depositing rime fog
  } else if (code === 51) {
    return "🌦️"; // Light drizzle
  } else if (code === 53) {
    return "🌧️"; // Moderate drizzle
  } else if (code === 55) {
    return "🌧️"; // Dense drizzle
  } else if (code === 56) {
    return "🌧️"; // Light freezing drizzle
  } else if (code === 57) {
    return "🌧️"; // Dense freezing drizzle
  } else if (code === 61) {
    return "🌦️"; // Slight rain
  } else if (code === 63) {
    return "🌧️"; // Moderate rain
  } else if (code === 65) {
    return "🌧️"; // Heavy rain
  } else if (code === 66) {
    return "🌧️"; // Light freezing rain
  } else if (code === 67) {
    return "🌧️"; // Heavy freezing rain
  } else if (code === 71) {
    return "🌨️"; // Slight snowfall
  } else if (code === 73) {
    return "🌨️"; // Moderate snowfall
  } else if (code === 75) {
    return "❄️"; // Heavy snowfall
  } else if (code === 77) {
    return "❄️"; // Snow grains
  } else if (code === 80) {
    return "🌦️"; // Slight rain showers
  } else if (code === 81) {
    return "🌧️"; // Moderate rain showers
  } else if (code === 82) {
    return "🌧️"; // Violent rain showers
  } else if (code === 85) {
    return "🌨️"; // Slight snow showers
  } else if (code === 86) {
    return "❄️"; // Heavy snow showers
  } else if (code === 95) {
    return "🌩️"; // Thunderstorm
  } else if (code === 96) {
    return "⛈️"; // Thunderstorm with hail
  } else if (code === 99) {
    return "⛈️"; // Severe thunderstorm with hail
  } else {
    return "❓"; // Unknown condition
  }
}
  return (
    <div className="text-base text-left h-full flex flex-col pb-[1px]">
      {/* <nav className="bg-[#18212f] border items-center border-[#1f2937] w-full h-[10%] flex">
        <h1 className="text-2xl flex gap-3 items-center ml-5 tracking-widest">
          <i className="fa-solid fa-location-dot"></i>
          <span>{cityName}</span>
        </h1>
        <h1 className="text-xl text-[#9ca3af] tracking-widest ml-auto">
          📅 Weekly Forecast from<span className="text-blue-400"> {dailyTime[0]} <span className="text-[#9ca3af]">To</span> {dailyTime[6]}</span>
        </h1>
        <div className="flex gap-3 items-center mr-5 ml-auto">
          <div>
            <i className="fa-solid fa-circle-user text-4xl"></i>
          </div>
          <p className="tracking-[3px] font-bold">Huzefa</p>
        </div>
      </nav> */}
      <WeatherInfoNav />
      {isLoading && <LoaderScreen />}
      {isError && <Error />}
      {!cityName && !isLoading && (
        
          <StartSearch> <p className="lg:text-3xl text-2xl">🔍 Search Weather For Entire Week</p> </StartSearch>
      )}
      {cityName && !isLoading && (
        <>
          <div
            className={`overflow-x-auto relative left-1/2  -translate-x-1/2 w-[98%] h-[35%] flex gap-5 pb-2 mt-5 rounded-lg ${styles.scroll}`}
          >
            {weekly.map((el, i) => {
              return (
                <WeatherCard
                  key={i}
                  index={i}
                  day={el.day}
                  temp={el.temp}
                  icon={el.icon}
                  sunrise={el.sunRise}
                  sunset={el.sunSet}
                  date={el.date}
                />
              );
            })}
          </div>
          <WeeklyCharts />
        </>
      )}
    </div>
  );
}
export default Weekly;