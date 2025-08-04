import { useSelector } from "react-redux";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";

function BarGraph() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { tempHourly, dayIndex} = useSelector((state) => state.weather);
  function startIndex(index){
    return index * 24;
  }
  function endIndex(index){
    return (index + 1 ) * 24
  }
  const temp = tempHourly.slice(startIndex(dayIndex),endIndex(dayIndex));
  let data = [];

  for(let i=0; i<24;i++){
    data.push({name:`${i < 10 ? '0' : ''}${i}:00`, temperature:temp[i]});
  }
  
  let date = new Date('2025-01-07');
  console.log(date.getDay());
    return (
      <div className=" h-[75%] flex justify-center mt-5 mb-5">
        <div className="bg-[#18212f] h-full w-[98%] rounded-xl text-base text-left flex flex-col">
          <h1 className="text-3xl mt-5 ml-5 tracking-widest">
            24 Hours Temperature Statistics in degree Celsius🌡️
          </h1>
          <div className="flex-grow mt-5">
            <ResponsiveContainer width="100%" height="95%">
              <BarChart
                width={500}
                height={400}
                data={data}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="opacity-[50%]"
                />
                <XAxis
                  dataKey="name"
                  tick={{ dy: 11 }}
                  style={{ fill: "white" }}
                  interval={0}
                />
                <YAxis style={{ fill: "white" }}  />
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
                <Bar
                  type="monotone"
                  dataKey="temperature"
                  stroke="##4f46e5"
                  strokeWidth={2}
                  fill="#4f46e5"
                  radius={2}
                >
                  <LabelList
                    dataKey="temperature"
                    position="top"
                    style={{ fontSize: "15px", fill: "white" }}
                    
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
}

export default BarGraph
