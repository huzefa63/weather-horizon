/* eslint-disable react/no-unescaped-entities */
import { NavLink } from "react-router-dom";
import NavBar from "../components/NavBar"
function PricingPage() {
    return (
      <div style={{scrollbarWidth:'none'}} className="h-screen overflow-y-scroll  bg-[#111527] flex flex-col items-center">
        <NavBar />
        <div className="flex justify-center ">
          <h1 className="text-[#e5e7eb]  shadow-2xl bg-[#18212f] rounded-xl p-3 mt-4 font-semibold lg:w-[75%] w-[90%] tracking-widest text-center">
            <span className="lg:text-4xl text-2xl text-cyan-400 tracking-widest">
              Choose Your Plan
            </span>
            <br />
            <br />
            <span className="lg:text-2xl text-xl tracking-widest">
              Affordable pricing for everyone, whether you're a casual user or a
              weather enthusiast.
            </span>
          </h1>
        </div>
        <div className="w-[95%] mb-16 rounded-2xl flex flex-col items-center bg-[#18212f] lg:h-[90vh] py-5 lg:py-0 mt-6">
          <div className="lg:mt-5 flex justify-center">
            <div className="py-2 bg-cyan-400 lg:px-16 px-10 -skew-x-12 h-fit">
              <h1 className="text-white tracking-widest lg:text-5xl text-3xl skew-x-12">
                Pricing Plans
              </h1>
            </div>
          </div>
          <div className=" w-[90%] mt-12 lg:h-[75%] gap-5 lg:gap-0 h-auto rounded-2xl flex lg:justify-evenly flex-col lg:flex-row">
            <div className="card w-[95%] lg:w-[30%] mx-auto border-t-8 border-purple-500">
              <header className="header text-purple-500">free</header>
              <p className="text-white text-3xl">
                $0,00 <span className="month">/month</span>
              </p>
              <p className="text-white text-2xl tracking-widest">
                Great for daily uses
              </p>
              <NavLink to='/login' >
                <button className="bg-purple-500 py-3 rounded-2xl tracking-widest text-white">
                register now for free
              </button>
              </NavLink>
              <div className="dividers">
                <hr /> <p>Features</p> <hr />
              </div>
              <ul className="features">
                <li>
                  <span className="mx-1">🌦</span> Basic weather updates
                </li>
                <li>📍 Current location support</li>
                <li>📅 3-day forecast</li>
              </ul>
            </div>
            <div className="card border-t-8  w-[95%] lg:w-[30%] mx-auto  border-blue-400">
              <header className="header text-blue-400">Pro Plan</header>
              <p className="text-white text-3xl">
                $9.99 <span className="month">/month</span>
              </p>
              <p className="text-white text-2xl tracking-widest">
                Great for buisnesses
              </p>
              <NavLink to='/login'>
                <button className="bg-blue-500 py-3 rounded-2xl tracking-widest text-white">
                register now with $9.99
              </button>
              </NavLink>
              <div className="dividers">
                <hr /> <p>Features</p> <hr />
              </div>
              <ul className="features">
                <li>
                  <span className="mx-1">⏱</span> Real-time updates
                </li>
                <li>📅 7-day forecast</li>
                <li>🔔 Personalized weather alerts</li>
              </ul>
            </div>
            <div className="card border-t-8  w-[95%] lg:w-[30%] mx-auto border-amber-500">
              <header className="header text-amber-500">Premium Plan</header>
              <p className="text-white text-3xl">
                $19.99 <span className="month">/month</span>
              </p>
              <p className="text-white text-2xl tracking-widest">
                great for Enterprises
              </p>
              <NavLink to='/login'>
                <button className="bg-amber-500 py-3 rounded-2xl tracking-widest text-white">
                register now with $19.99
              </button>
              </NavLink>
              <div className="dividers">
                <hr /> <p>Features</p> <hr />
              </div>
              <ul className="features">
                <li>🌍 Global coverage</li>
                <li>📅 14-day forecast</li>
                <li>📊 Detailed analytics and trends</li>
                <li>🚀 Priority support</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
}

export default PricingPage
