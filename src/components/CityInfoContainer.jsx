import { useSelector } from "react-redux";
import CityInfoCard from "./CityInfoCard";

function CityInfoContainer() {
  const {
    airQuality,
    uvIndex,
    humidity,
    windSpeed,
    dayIndex,
  } = useSelector((state) => state.weather);
  function uvIndexCategory(uv) {
    if (uv >= 0 && uv <= 2) {
      return "Low risk ☀️";
    } else if (uv > 2 && uv <= 5) {
      return "Moderate risk 🌤️";
    } else if (uv > 5 && uv <= 7) {
      return "High risk 🌞";
    } else if (uv > 7 && uv <= 10) {
      return "Very high risk 🔥";
    } else if (uv > 10) {
      return "Extreme risk 🌋";
    } else {
      return "only available for 5 days";
    }
  }

  function windSpeedCategory(speed) {
    if (speed >= 0 && speed <= 5) {
      return "Calm 🌬️";
    } else if (speed > 5 && speed <= 15) {
      return "Breezy 🌾";
    } else if (speed > 15 && speed <= 30) {
      return "Windy 💨";
    } else if (speed > 30 && speed <= 50) {
      return "Strong Wind 🌪️";
    } else if (speed > 50) {
      return "Gale Force ⚠️";
    } else {
      return "Invalid Wind Speed ❓";
    }
  }

  function airQualityCategory(aqi) {
    if (aqi >= 0 && aqi <= 50) {
      return "Good 😊";
    } else if (aqi > 50 && aqi <= 100) {
      return "Moderate 😐";
    } else if (aqi > 100 && aqi <= 150) {
      return "Unhealthy for sensitive groups 😷";
    } else if (aqi > 150 && aqi <= 200) {
      return "Unhealthy 🤢";
    } else if (aqi > 200 && aqi <= 300) {
      return "Very unhealthy 🛑";
    } else if (aqi > 300) {
      return "Hazardous ☠️";
    } else {
      return "only available for 5 days";
    }
  }

  function humidityCategory(humidity) {
    if (humidity >= 0 && humidity <= 30) {
      return "Low Humidity 🌵";
    } else if (humidity > 30 && humidity <= 60) {
      return "Comfortable 😊";
    } else if (humidity > 60 && humidity <= 80) {
      return "High Humidity 💦";
    } else if (humidity > 80 && humidity <= 100) {
      return "Very Humid 🌊";
    } else {
      return "Invalid Humidity ❓";
    }
  }

  function showAirQuality(airQuality,index){
    return airQuality[index * 24];
  }
  

  return (
    <div className=" w-full h-[52%] mt-5 mb-5 flex flex-col gap-5">
      <div className="w-full h-1/2 flex justify-between">
        <CityInfoCard>
          <h1 className="text-[#9ca3af]">
            {" "}
            <i className="fa-solid fa-wind text-[#e5e7eb]"></i> Air Quality{" "}
          </h1>
          <h1 className="lg:text-6xl text-4xl tracking-widest">
            {showAirQuality(airQuality,dayIndex) || '❓'}
          </h1>
          <p>{airQualityCategory(showAirQuality(airQuality,dayIndex))}</p>
        </CityInfoCard>

        <CityInfoCard>
          <h1 className="text-[#9ca3af]">
            <i className="fa-solid fa-fan text-[#e5e7eb]"></i> Wind Status
          </h1>
          <h1 className="lg:text-6xl text-4xl tracking-widest flex items-end gap-1">
            {windSpeed[dayIndex * 24]}{" "}
            <span className=" text-lg mb-1">km/h</span>
          </h1>
          <p>{windSpeedCategory(windSpeed[dayIndex * 24])}</p>
        </CityInfoCard>
      </div>
      <div className="w-full h-1/2 flex justify-between">
        <CityInfoCard>
          <h1 className="text-[#9ca3af]">
            <i className="fa-solid fa-eye text-[#e5e7eb]"></i> UV index
          </h1>
          <h1 className="lg:text-6xl text-4xl tracking-widest flex items-end gap-1">
            {uvIndex[dayIndex * 24] ?? '❓'}
          </h1>
          <p>{uvIndexCategory(uvIndex[dayIndex * 24])}</p>
        </CityInfoCard>
        <CityInfoCard>
          <h1 className="text-[#9ca3af]">💧 Humidity</h1>
          <h1 className="lg:text-6xl text-4xl tracking-widest flex items-end">
            {humidity[dayIndex * 24]} <span className=" text-2xl">%</span>
          </h1>
          <p>{humidityCategory(humidity[dayIndex * 24])}</p>
        </CityInfoCard>
      </div>
    </div>
  );
}

export default CityInfoContainer;
