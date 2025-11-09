/* eslint-disable react/prop-types */
import { useNavigate } from "react-router-dom";
// import { airQualityLoaded, loaded, loading, weatherLoaded } from "../redux/reducers/weatherSlice";
import { useDispatch, useSelector,} from "react-redux";
import { updateIndex } from "../redux/reducers/weatherSlice";

// import { loading } from "../redux/reducers/weatherSlice";

function WeatherCard({day,temp,icon,sunrise,sunset,date,index}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {dayIndex} = useSelector(state=> state.weather);
  // const {lat,lng,cityName} = useSelector(state=>state.weather);
  let newDate = new Date(date);
  let modifiedDate = newDate.toLocaleDateString('en-US',{day:'numeric',month:'short',year:'numeric'});

    return (
      <div
        onClick={() => {
          navigate("/app/forecast");
          dispatch(updateIndex({ index: index }));
        }}
        // onClick={handleSubmit}
        className={`h-full border ${
          dayIndex === index
            ? "bg-[#16263b]/30 border-2 shadow-lg border-blue-400/40"
            : "bg-[#18212f]/30"
        }   border-[#1f2937] flex-shrink-0 lg:w-[15.3%] pb-6 pt-3 lg:px-0 px-5 hover:bg-[#1e2a3a]/60 hover:cursor-pointer transition-all duration-300  rounded-lg  flex flex-col justify-between`}
      >
        <h1 className="text-[1.2rem] border-b-2 text-[#e5e7eb] pb-2 border-b-[#9ca3af49] tracking-wider text-center mt-1 font-semibold">
          📅 {day}
        </h1>
        <p className="text-6xl text-center  flex items-center justify-around">
          <span className="text-lg">
            <i className="fa-solid fa-temperature-quarter text-red-400"></i>{" "}
            {temp}&#176;
          </span>
          {icon}
        </p>
        <div className="h-[30%] ml-3 flex flex-col gap-2 text-sm mt-  text-[#e5e7eb]">
          <p className="tracking-wider">
            Date :{" "}
            <span className=" text-[#9ca3af] tracking-widest">
              {modifiedDate}
            </span>
          </p>

          <p className="tracking-wider">
            sunrise:
            <span className="tracking-widest text-[#9ca3af]"> {sunrise}</span>
          </p>
          <p className="tracking-widest">
            sunset:
            <span className="tracking-widest text-[#9ca3af]"> {sunset}</span>
          </p>
        </div>
      </div>
    );
}

export default WeatherCard
