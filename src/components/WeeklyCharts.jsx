import { useSelector } from "react-redux";
import { CartesianGrid, Cell, LabelList, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
function WeeklyCharts() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const {airQuality, tempMin, tempMax, dailyTime} = useSelector((state)=> state.weather);
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const daysOfWeek2 = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

    // const temperatureData = [
    //   { name: "sunday", temperature: 30 },
    //   { name: "monday", temperature: 32 },
    //   { name: "tuesday", temperature: 28 },
    //   { name: "wednesday", temperature: 27 },
    //   { name: "thursday", temperature: 33 },
    //   { name: "friday", temperature: 29 },
    //   { name: "saturday", temperature: 31 },
    // ];
    let temperatureData = [];
    let temperatureDataMob = [];

    for(let i=0;i<=6;i++){
      let date = new Date(dailyTime[i]);
      let dayOfWeek = date.getDay();
      temperatureData.push({name: daysOfWeek[dayOfWeek], temperature: ((tempMax[i]+tempMin[i])/2).toFixed(1)});
      temperatureDataMob.push({name: daysOfWeek2[dayOfWeek], temperature: ((tempMax[i]+tempMin[i])/2).toFixed(1)});
    }

    function LowestTemperature(arr){
      let lowestTemp = arr[0].temperature;
      for(let i=0;i<=arr.length - 1;i++){
        if(arr[i].temperature < lowestTemp ){
          lowestTemp = arr[i].temperature;
        }
      }
      return lowestTemp;
    }

    // const airQualityData = [
    //   { name: "sunday", airQuality: 50 },
    //   { name: "monday", airQuality: 60 },
    //   { name: "tuesday", airQuality: 55 },
    //   { name: "wednesday", airQuality: 70 },
    //   { name: "thursday", airQuality: 65 },
    //   { name: "friday", airQuality: 80 },
    //   { name: "saturday", airQuality: 75 },
    // ];

    let airQualityData = [];
    let startIndex = 0;
    let endIndex = 24;
    for(let i=0;i<=4;i++){
      let date = new Date(dailyTime[i]);
      let weekday = date.getDay();
      let air = airQuality.slice(startIndex,endIndex);
      let average = (air.reduce((acc,curr) => acc + curr ,0) / 24).toFixed(1);

      airQualityData.push({name: daysOfWeek[weekday], airQuality: Number(average)});
      startIndex += 24;
      endIndex += 24;
    }
    
    console.log("Temperature Data:", temperatureData);
    console.log("Air Quality Data:", airQualityData);

const pieColors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
   
    return (
      <div className=" w-full h-1/2  mt-5 text-base flex lg:justify-around flex-col lg:flex-row">
        <div className=" h-full w-[48%] hidden lg:block pb-5 border border-[#1f2937] bg-[#18212f]/30 rounded-lg ">
          <h1 className="text-xl text-[#9ca3af] mt-2 ml-5 tracking-widest">
            5 Days Air Quality Statistics <i className="fa-solid fa-wind"></i>
          </h1>
          <PieChart width={550} height={350} className="">
            <Pie
              data={airQualityData}
              cx={190}
              cy={170}
              labelLine={false}
              label
              outerRadius={110}
              fill="#8884d8"
              dataKey="airQuality"
            >
              {airQualityData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={pieColors[index % pieColors.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#111527",
                fontSize: "15px",
                textAlign: "left",
                letterSpacing: "1px",
                border: "none",
              }}
              itemStyle={{ fontSize: "25px", color: "white" }}
            />
            <Legend
              layout="vertical" // Arrange items vertically
              verticalAlign="middle" // Align in the middle
              align="right" // Align to the left of this container
              wrapperStyle={{
                padding: "10px",
                lineHeight: "2",
                letterSpacing: "1px",
              }}
            />
          </PieChart>
        </div>
        <div className=" h-full mx-auto w-[95%] lg:hidden block pb-5 border border-[#1f2937] bg-[#18212f]/30 rounded-lg ">
          <h1 className="text-xl text-[#9ca3af] mt-2 ml-5 tracking-widest">
            5 Days Air Quality Statistics <i className="fa-solid fa-wind"></i>
          </h1>
          <PieChart width={500} height={350} className="">
            <Pie
              data={airQualityData}
              cx={120}
              cy={170}
              labelLine={false}
              label
              outerRadius={70}
              fill="#8884d8"
              dataKey="airQuality"
            >
              {airQualityData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={pieColors[index % pieColors.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#111527",
                fontSize: "15px",
                textAlign: "left",
                letterSpacing: "1px",
                border: "none",
              }}
              itemStyle={{ fontSize: "25px", color: "white" }}
            />
            <Legend
              layout="vertical" // Arrange items vertically
              verticalAlign="middle" // Align in the middle
              align="left" // Align to the left of this container
              wrapperStyle={{
                // padding: "5px",
                lineHeight: "2",
                letterSpacing: "1px",
              }}
            />
          </PieChart>
        </div>
        <div className=" h-full hidden lg:block lg:w-[48%] w-[95%] lg:mx-0 mx-auto mt-5 lg:mt-0 pb-5 border pr-2 border-[#1f2937]  bg-[#18212f]/30 rounded-lg">
          <h1 className="text-xl text-[#9ca3af] mt-2 ml-5 tracking-widest">
            7 Days Temperature Statistics in degree 🌡️
          </h1>
          <ResponsiveContainer width="100%" height="90%" className={""}>
            <LineChart
              className=""
              width={500}
              height={300}
              data={temperatureData}
              margin={{
                top: 30,
                right: 30,
                // left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                className=" brightness-[50%]"
              />
              <XAxis
                dataKey="name"
                style={{ fill: "#e5e7eb", fontSize: "15px" }}
                tick={{ dy: 10 }}
              />
              <YAxis
                style={{ fill: "#e5e7eb" }}
                tick={{ dx: -10 }}
                domain={[LowestTemperature(temperatureData) < 0 && LowestTemperature(temperatureData) > -12 ?  -20 : 'auto',LowestTemperature(temperatureData) < 0 ? 10 : 'auto']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111527",
                  fontSize: "15px",
                  textAlign: "left",
                  letterSpacing: "1px",
                  border: "none",
                }}
                itemStyle={{ fontSize: "25px", color: "white" }}
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#8884d8"
                activeDot={{ r: 8 }}
              >
                {" "}
                <LabelList
                  dataKey="temperature"
                  position={"top"}
                  style={{ fill: "white", fontSize: "15px" }}
                  dy={-10}
                />{" "}
              </Line>
              {/* <Line type="monotone" dataKey="temperature" stroke="#82ca9d" /> */}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className=" h-full lg:hidden block lg:w-[48%] w-[95%] lg:mx-0 mx-auto mt-5 lg:mt-0 pb-5 border pr-2 border-[#1f2937]  bg-[#18212f]/30 rounded-lg">
          <h1 className="text-xl text-[#9ca3af] mt-2 ml-5 tracking-widest">
            7 Days Temperature Statistics in degree 🌡️
          </h1>
          <ResponsiveContainer width="100%" height="90%" className={""}>
            <LineChart
              className=""
              width={500}
              height={300}
              data={temperatureDataMob}
              margin={{
                top: 30,
                right: 30,
                // left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                className=" brightness-[50%]"
              />
              <XAxis
                dataKey="name"
                style={{ fill: "#e5e7eb", fontSize: "15px" }}
                tick={{ dy: 10 }}
              />
              <YAxis
                style={{ fill: "#e5e7eb" }}
                tick={{ dx: -10 }}
                domain={[LowestTemperature(temperatureData) < 0 && LowestTemperature(temperatureData) > -12 ?  -20 : 'auto',LowestTemperature(temperatureData) < 0 ? 10 : 'auto']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111527",
                  fontSize: "15px",
                  textAlign: "left",
                  letterSpacing: "1px",
                  border: "none",
                }}
                itemStyle={{ fontSize: "25px", color: "white" }}
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#8884d8"
                activeDot={{ r: 8 }}
              >
                {" "}
                <LabelList
                  dataKey="temperature"
                  position={"top"}
                  style={{ fill: "white", fontSize: "15px" }}
                  dy={-10}
                />{" "}
              </Line>
              {/* <Line type="monotone" dataKey="temperature" stroke="#82ca9d" /> */}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
}

export default WeeklyCharts
