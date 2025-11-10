import { useSelector } from "react-redux";
import {
  LineChart,
  Line,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";

// ✅ Custom Tooltip Component
function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111527]  border-[#2bb2db] rounded-lg px-4 py-2 shadow-md text-white">
        <p className="text-sm text-gray-300">{label}</p>
        <p className="text-lg font-semibold ">
          🌡️ {payload[0].value}°C
        </p>
      </div>
    );
  }
  return null;
}

function LineGraph() {
  const { tempHourly, dayIndex } = useSelector((state) => state.weather);

  function startIndex(index) {
    return index * 24;
  }
  function endIndex(index) {
    return (index + 1) * 24;
  }

  const temp = tempHourly.slice(startIndex(dayIndex), endIndex(dayIndex));
  const data = [];

  for (let i = 0; i < 24; i++) {
    data.push({ name: `${i < 10 ? "0" : ""}${i}:00`, temperature: temp[i] });
  }

  return (
    <div className="lg:h-[95%] lg:w-full h-[500px] flex min-w-full justify-center mt-5">
      <div className="h-full lg:w-[98%] rounded-xl text-base text-left flex flex-col">
        {/* Large screen */}
        <div className="flex-grow hidden lg:flex">
          <ResponsiveContainer width="100%" height="99%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="2 2" className="opacity-[50%]" />
              <XAxis
                dataKey="name"
                tick={{ dy: 15 }}
                style={{ fill: "white", fontSize: "12" }}
                interval={0}
              />
              <YAxis style={{ fill: "white" }} domain={[0, 60]} />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#2bb2db", strokeWidth: 1 }}
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#2bb2dbcf"
                strokeWidth={3}
                dot={{
                  r: 1,
                  stroke: "#D4EBF8",
                  strokeWidth: 2,
                  fill: "#46b3e5a3",
                }}
                activeDot={{ r: 6 }}
              >
                <LabelList
                  dataKey="temperature"
                  position="top"
                  style={{ fontSize: "13px", fill: "white" }}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Mobile screen */}
        <div className="flex-grow mt-5 flex lg:hidden">
          <ResponsiveContainer width="100%" height="95%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-[50%]" />
              <XAxis
                dataKey="name"
                tick={{ dy: 11 }}
                style={{ fill: "white", fontSize: "10" }}
                interval={2}
              />
              <YAxis style={{ fill: "white" }} />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#4f46e5", strokeWidth: 1 }}
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#4f46e5"
                strokeWidth={2}
                dot={{
                  r: 3,
                  stroke: "#D4EBF8",
                  strokeWidth: 2,
                  fill: "#4f46e5",
                }}
                activeDot={{ r: 5 }}
              >
                <LabelList
                  dataKey="temperature"
                  position="top"
                  style={{ fontSize: "8px", fill: "white" }}
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default LineGraph;
