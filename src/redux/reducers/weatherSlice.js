import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userName:'',
    value:'',
    cityName:'',
    lat:'',
    lng:'',
    temp:'',
    tempHourly:[],
    tempMin:[],
    tempMax:[],
    sunrise:[],
    sunset:[],
    weatherCode:[],
    precipitation:[],
    precipitationTime:[],
    dailyTime:[],
    dailySunrise:[],
    dailySunset:[],
    dailyWeatherCode:[],
    airQuality:[],
    uvIndex:[],
    windSpeed:[],
    humidity:[],
    isLoading:false,
    isError:false,
    errorMessage:'',
    dayIndex:0,
};

const weatherSlice = createSlice({
    name:'weather',
    initialState,
    reducers:{
      createUser:(state,{payload}) => {
        state.userName = payload.name;
      },
        loading:(state)=> {
            state.isLoading = true;
        },
       loaded:(state,{payload})=> {
        state.isLoading = false;
        state.cityName = payload.cityName;
        state.lat = payload.lat;
        state.lng = payload.lng;
       },
       weatherLoaded:(state,{payload}) => {
        state.temp = payload.weatherObject.current.temperature_2m;
        state.weatherCode = payload.weatherObject.daily.weather_code;
        state.sunrise = payload.weatherObject.daily.sunrise;
        state.sunset = payload.weatherObject.daily.sunset;
        state.windSpeed = payload.weatherObject.hourly.wind_speed_10m ;
        state.humidity = payload.weatherObject.hourly.relative_humidity_2m ;
        state.precipitation = payload.weatherObject.hourly.precipitation_probability;
        state.precipitationTime = payload.weatherObject.hourly.time;
        state.tempHourly = payload.weatherObject.hourly.temperature_2m;
        state.tempMin = payload.weatherObject.daily.temperature_2m_min;
        state.tempMax = payload.weatherObject.daily.temperature_2m_max;
        state.dailyTime = payload.weatherObject.daily.time;
        state.dailySunrise = payload.weatherObject.daily.sunrise;
        state.dailySunset = payload.weatherObject.daily.sunset;
        state.dailyWeatherCode = payload.weatherObject.daily.weather_code;
       },
       airQualityLoaded:(state,{payload}) => {
        state.airQuality = payload.airObject.hourly.pm2_5;
        state.uvIndex = payload.airObject.hourly.uv_index;
       },
       updateIndex:(state,{payload}) => {
        state.dayIndex = payload.index;
       },
       setError:(state) => {
        state.isError = true; 
        state.isLoading = false;
       },
       clearError:(state) =>{
        state.isError = false;
       },
       setValue:(state,{payload}) => {
        state.value = payload.value;
       }
    }
})

export default weatherSlice.reducer;
export const { weatherLoaded,airQualityLoaded,loaded, loading, updateIndex, createUser,setError, clearError,setValue } = weatherSlice.actions;