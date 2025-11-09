import { useDispatch, useSelector } from "react-redux";
import { airQualityLoaded, loaded, loading, setError, setValue, weatherLoaded } from "../redux/reducers/weatherSlice";
import { useNavigate } from "react-router-dom";
import MobileAppNav from "./MobileAppNav";
import { useState } from "react";
const api_key = '2017126ec1d3b987d80cb81e527e2337'
function WeatherInfoNav() {
  const {cityName, dayIndex, userName, value} = useSelector(state=>state.weather);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showMenu,setShowMenu] = useState(false);
 async function handleSubmit(e,value){
    e.preventDefault();
    try{
      dispatch(loading());
       const positionRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=1&appid=${api_key}`);

    const [positionData] = await positionRes.json();

   const weatherRes = await fetch(
     `https://api.open-meteo.com/v1/forecast?latitude=${positionData.lat}&longitude=${positionData.lon}&daily=sunrise,sunset,weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m&hourly=precipitation_probability,,wind_speed_10m,relative_humidity_2m,temperature_2m&timezone=auto`
   );

   const airQualityRes = await fetch(
     `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${positionData.lat}&longitude=${positionData.lon}&hourly=pm2_5,uv_index&timezone=auto`
   );

   const weatherData = await weatherRes.json();
   console.log(weatherData);

   const airQualityData = await airQualityRes.json();
   console.log(airQualityData);
   dispatch(loaded({cityName:value,lat:positionData.lat,lng:positionData.lon}));
   dispatch(weatherLoaded({weatherObject:weatherData}));
   dispatch(airQualityLoaded({airObject:airQualityData}));
   navigate(`?search=${value}&lat=${positionData.lat}&lng=${positionData.lon}`,{replace:true});
  }
    catch(err){
      dispatch(setError());
      console.error(err);
    }
  }
  const date = new Date();
  date.setDate(date.getDate() + dayIndex);
  let modifiedDate = date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
    return (
      <>
        <nav className="bg-[#18212f]/30 text-left border border-[#1f2937] w-full h-[10%] flex text-lg items-center justify-between">
          <div className="ml-3 flex-grow lg:flex hidden  w-[40%] ">
            <p
              className={`tracking-widest text-stone-200 text-[1rem] mt-1 flex flex-col `}
            >
              {" "}
              <span className="ml-1">
                <i className="fa-solid fa-location-dot mr-3 "></i>
                {cityName || "location"}
              </span>{" "}
              <span className=" text-stone-300 ">
                <span className="mr-1">📅</span>
                {modifiedDate.replace(",", " ,")}
              </span>
            </p>
          </div>
          <div className="flex lg:block lg:w-[60%] items-center gap-5">
            <i className="fa-solid fa-bars ml-3 text-xl flex lg:hidden" onClick={()=>setShowMenu(true)}></i>
            <form className="flex gap-3 px-2 lg:px-0 lg:w-full">
              <div className="w-[70%] relative h-[80%]">
                <input
                  type="text"
                  className="input lg:rounded-full rounded-xl w-full placeholder:text-sm pr-10 h-full transition-all duration-300"
                  placeholder="Search for any place..."
                  spellCheck="false"
                  value={value}
                  onChange={(e) =>
                    dispatch(setValue({ value: e.target.value }))
                  }
                />
                <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2"></i>
              </div>
              <button
                className="bg-blue-800 px-6 rounded-3xl transition-all duration-300 hover:bg-blue-900"
                onClick={(e) => handleSubmit(e, value)}
              >
                Search
              </button>
            </form>
          </div>

          <div className="lg:flex hidden gap-3 items-center mr-5">
            <div>
              <i className="fa-solid fa-circle-user text-4xl"></i>
            </div>
            <p className="tracking-[3px] font-bold">{userName}</p>
          </div>
        </nav>
       { showMenu && <MobileAppNav setShowMenu={setShowMenu}/>}
      </>
    );
}
export default WeatherInfoNav