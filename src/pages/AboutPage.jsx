/* eslint-disable react/no-unescaped-entities */
import NavBar from "../components/NavBar"

function AboutPage() {
    return (
      <div className="h-screen bg-[#111527] flex flex-col items-center">
        <NavBar />
        <div className="flex-grow  flex flex-col justify-around">
          <div className="flex justify-center  ">
            <h1 className="text-[#e5e7eb] shadow-2xl bg-[#18212f] rounded-xl p-3 mt- font-semibold w-[75%] tracking-widest text-center">
              <span className="text-3xl">
                Welcome to{" "}
                <span className="text-cyan-400">Weather Horizon</span>
              </span>
              <br />
              <br />
              <span className=" ">
                your go-to source for real-time weather updates and forecasts!
                Whether you're planning your day, a weekend getaway, or just
                curious about the weather, we've got you covered with accurate,
                easy-to-understand data.
              </span>
            </h1>
          </div>
          <div className="flex justify-center mt-">
            <div className=" py-2 px-16 bg-cyan-500 -skew-x-12">
              <h1 className="text-white text-5xl tracking-widest skew-x-12">
                Features
              </h1>
            </div>
          </div>

          <div className="h-[50%] mt-8 flex justify-evenly">
            <div className="shadow-2xl w-[30%] h-[310px] pt-3 pb-3 rounded-3xl  bg-[#18212f] flex flex-col items-center justify-center">
              <h1 className="text-cyan-400 text-3xl mt- tracking-widest">
                ⏱ Real Time Updates{" "}
              </h1>
              <p className="text-[#e5e7eb] tracking-wider  text-center w-[90%] mt-5  ">
                At Weather Horizon, staying ahead of the weather is our
                priority. Our real-time updates ensure that you’re always
                informed about the latest weather conditions as they happen.
                This ensures you have access to the most accurate and up-to-date
                information. No more surprises—just real-time insights at your
                fingertips.
              </p>
            </div>
            <div className="shadow-2xl h-[310px] w-[30%] pt-3 pb-3 rounded-3xl bg-[#18212f] flex flex-col items-center justify-center">
              <h1 className="text-cyan-400 text-3xl mt-4 tracking-widest">
                <i className="fa-solid fa-satellite-dish"></i> Forecasting
              </h1>
              <p className="text-[#e5e7eb] tracking-wider  text-center w-[90%] mt-5">
                Planning ahead has never been easier with Weather Horizon’s
                advanced forecasting feature. Our app provides detailed daily
                and weekly weather predictions. From temperature highs and lows
                to rain probabilities and wind conditions, our forecasts are
                packed with valuable insights to help you prepare for any
                scenario. So you can do what you want.
              </p>
            </div>
            <div className="shadow-2xl w-[30%] h-[310px] pt-3 pb-3 rounded-3xl bg-[#18212f] flex flex-col items-center justify-center">
              <h1 className="text-cyan-400 text-3xl mt-4 tracking-widest">
                <i className="fa-solid fa-circle-exclamation"></i> Weather
                Alerts
              </h1>
              <p className="text-[#e5e7eb] tracking-widest  text-center w-[90%] mt-5">
                Stay one step ahead with Personalized Weather Alerts, a feature
                designed to keep you informed about critical weather changes .
                Whether you need notifications about upcoming rain, temperature
                drops, or extreme weather conditions, our app lets you set
                custom alerts for the weather updates that matter most to you.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
}

export default AboutPage
