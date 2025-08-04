export function sunriseTime(sunrise,index){
    const sunriseTime = sunrise[index]?.split("T")[1];
    const sunriseIndianTime = sunriseTime?.split(":")[0];
    const sunriseTimeInNumber = Number(sunriseIndianTime);
    const sunriseAmOrPm = sunriseTimeInNumber > 12 ? "PM" : "AM";
    const finalsunRiseTime =
      sunriseTimeInNumber > 12
        ? `${sunriseTimeInNumber - 12} ${sunriseTime?.split(":")[1]}`
        : `${sunriseTimeInNumber}:${sunriseTime?.split(":")[1]}`;

        return finalsunRiseTime + ' ' + sunriseAmOrPm;
}

export function sunsetTime(sunset,index){
     const sunsetTime = sunset[index]?.split("T")[1];
     const sunsetIndianTime = sunsetTime?.split(":")[0];
     const sunsetTimeInNumber = Number(sunsetIndianTime);
     const sunsetAmOrPm = sunsetTimeInNumber > 12 ? "PM" : "AM";
     const finalsunsetTime =
       sunsetTimeInNumber > 12
         ? `${sunsetTimeInNumber - 12}:${sunsetTime?.split(":")[1]}`
         : `${sunsetTimeInNumber}:${sunsetTime?.split(":")[1]}`;

        return finalsunsetTime + ' ' + sunsetAmOrPm;

}