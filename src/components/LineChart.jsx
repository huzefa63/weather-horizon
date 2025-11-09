import { useSelector } from "react-redux";
import { LineChart,Line, ResponsiveContainer, YAxis, XAxis, Tooltip, Rectangle, CartesianGrid, LabelList } from "recharts";
function LineGraph() {
  const { precipitation, precipitationTime, dayIndex} =
    useSelector((state) => state.weather);
  let currentHours = new Date().getHours();
  currentHours = String(currentHours).padStart(2,'0');
  currentHours = currentHours.concat(':');
  console.log(currentHours);

  let index = precipitationTime.findIndex((el)=> el.includes(currentHours));
  console.log(index);

  let precipitationHoursChances = precipitation.slice(!dayIndex?  index : dayIndex * 24,!dayIndex ?  index + 12 : dayIndex * 24 + 12);
  console.log(precipitationHoursChances);

  let precipitationhours = precipitationTime.slice(!dayIndex?  index : dayIndex * 24,!dayIndex ?  index + 12 : dayIndex * 24 + 12).map((time)=> {
    return time.split('T')[1];
  })

  console.log(precipitationhours)


  const data = [];

  for(let i=0; i<=11;i++){
    data.push({name:precipitationhours[i], precipitation:precipitationHoursChances[i]})
  }



//  const data = [
//    { name: "00:00", precepation: 30 },
//    { name: "01:00", precepation: 45 },
//    { name: "02:00", precepation: 60 },
//    { name: "03:00", precepation: 55 },
//    { name: "04:00", precepation: 72 },
//    { name: "05:00", precepation: 38 },
//    { name: "06:00", precepation: 90 },
//    { name: "07:00", precepation: 68 },
//    { name: "08:00", precepation: 33 },
//    { name: "09:00", precepation: 100 },
//    { name: "10:00", precepation: 53 },
//    { name: "11:00", precepation: 60 },
//    { name: "12:00", precepation: 77 },
//  ];

  return (
    <>
      <div className="bg-[#18212f]/30 hidden lg:block lg:w-full lg:h-[67.5%] h-full pb-5 lg:pb-0 pr-3 pt-3 border border-[#1f2937]  rounded-xl mt-5">
        <h1 className="text-left text-2xl ml-4 mb-5 tracking-wider">
          Precipitation Chances 🌧️ in %{" "}
        </h1>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart width={150} height={100} data={data} barCategoryGap={5}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-[50%]" />
            <YAxis
              tick={{ fontSize: "15px" }}
              style={{ fill: "white" }}
              domain={[0, 100]}
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: "12px", dy: 3 }}
              interval={0}
              style={{ fill: "white" }}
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
              dataKey="precipitation"
              fill="#4f46e5"
              radius={10}
              activeBar={<Rectangle fill="pink" stroke="blue" />}
            >
              <LabelList
                dataKey="precepation"
                position="top"
                style={{ fontSize: "15px", fill: "white" }}
                dy={-10}
              />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-[#18212f]/30 lg:hidden block lg:w-full lg:h-[67.5%] h-full pb-5 lg:pb-0 pr-3 pt-3 border border-[#1f2937]  rounded-xl mt-5">
        <h1 className="text-left text-2xl ml-4 mb-5 tracking-wider">
          Precipitation Chances 🌧️ in %{" "}
        </h1>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart width={150} height={100} data={data} barCategoryGap={5}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-[50%]" />
            <YAxis
              tick={{ fontSize: "15px" }}
              style={{ fill: "white" }}
              domain={[0, 100]}
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: "12px", dy: 3 }}
              interval={1}
              style={{ fill: "white" }}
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
              dataKey="precipitation"
              fill="#4f46e5"
              radius={10}
              activeBar={<Rectangle fill="pink" stroke="blue" />}
            >
              <LabelList
                dataKey="precepation"
                position="top"
                style={{ fontSize: "15px", fill: "white" }}
                dy={-10}
              />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export default LineGraph;
