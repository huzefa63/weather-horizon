/* eslint-disable react/no-unescaped-entities */
import CityCard from './CityCard';
import CityInfoCard from './CityInfoContainer';
import CityMap from './CityMap';
import WeatherInfoNav from './WeatherInfoNav';
import LineGraph from './LineChart';
import BarGraph from './BarChart';
import LoaderScreen from './LoaderScreen';
import StartSearch from './StartSearch';
import { useSelector } from 'react-redux';
import Error from './Error';
function WeatherInfo() {
  const {cityName,isLoading,isError} = useSelector((state)=> state.weather);
   return (
     <div className={`h-screen bg-cover bg-opacity-50 overflow-auto`} >
       <WeatherInfoNav />
       {isError && <Error />}
       {isLoading && <LoaderScreen />}
       {!isLoading && !cityName && (
         <StartSearch>
           {" "}
           <p className="text-3xl"> 🔍 Search Today's Weather </p>{" "}
         </StartSearch>
       )}
       {cityName && !isLoading && (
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
       )}
     </div>
   );
}

export default WeatherInfo