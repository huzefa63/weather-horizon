import styles from "./AppNav.module.css";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/weather.webp";

function MobileAppNav({ setShowMenu }) {
  const year = new Date().getFullYear();
  const navigate = useNavigate();

  return (
    <div className="h-screen fixed top-0 left-0 z-[1000] flex bg-[#18212f] w-full border-r border-r-[#1f2937] flex-col">
      {/* Close Button */}
      <i
        className="fa-solid fa-xmark absolute right-4 top-4 text-xl sm:text-2xl hover:cursor-pointer"
        onClick={() => setShowMenu(false)}
      ></i>

      {/* Logo & Title */}
      <div className="flex items-center mt-4 sm:mt-5 gap-3 px-4">
        <img
          src={logo}
          alt="app logo"
          className="w-[15%] sm:w-[15%] hover:cursor-pointer rounded-full shadow-2xl"
          style={{ boxShadow: "0 0 5px 1px #6666" }}
          onClick={() => navigate("/")}
        />
        <p
          onClick={() => navigate("/")}
          className="text-[#e5e7eb] tracking-widest text-base sm:text-lg hover:cursor-pointer"
        >
          Weather Horizon
        </p>
      </div>

      {/* Navigation Links */}
      <div className="text-white mt-5">
        <div className="text-left flex flex-col gap-2 sm:gap-3 text-xl sm:text-2xl font-medium">
          <NavLink
            to="/app/forecast"
            className={({ isActive }) =>
              isActive
                ? `${styles.navLink} ${styles.active} hover:bg-[#111527] hover:cursor-pointer w-full`
                : `${styles.navLink} hover:bg-[#111527] hover:cursor-pointer w-full`
            }
          >
            🛰️ Forecast
          </NavLink>

          <NavLink
            to="/app/weekly"
            className={({ isActive }) =>
              isActive
                ? `${styles.navLink} ${styles.active} hover:bg-[#111527] hover:cursor-pointer w-full`
                : `${styles.navLink} hover:bg-[#111527] hover:cursor-pointer w-full`
            }
          >
            📅 Weekly
          </NavLink>

          <NavLink
            to="/app/map"
            className={({ isActive }) =>
              isActive
                ? `${styles.navLink} ${styles.active} hover:bg-[#111527] hover:cursor-pointer w-full`
                : `${styles.navLink} hover:bg-[#111527] hover:cursor-pointer w-full`
            }
          >
            🌐 Map
          </NavLink>

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? `${styles.navLink} ml-1 ${styles.active} hover:bg-[#111527] hover:cursor-pointer w-full`
                : `${styles.navLink} ml-1 hover:bg-[#111527] hover:cursor-pointer w-full`
            }
          >
            <i className="fa-solid fa-home mr-1 text-xs sm:text-sm ml-[0.20rem]"></i>{" "}
            Home
          </NavLink>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={() => {
          navigate("/");
          localStorage.setItem("name", "");
        }}
        className="bg-red-500 w-fit ml-6 mt-4 text-sm sm:text-base text-white font-bold py-1.5 sm:py-2 px-5 sm:px-6 rounded-lg shadow-md hover:bg-red-600 hover:-translate-y-1 transition transform duration-300"
      >
        <i className="fa-solid fa-arrow-right-from-bracket mr-1 sm:mr-2"></i>
        Logout
      </button>

      {/* Footer */}
      <div className="text-gray-300 font-bold absolute bottom-3 left-1/2 -translate-x-1/2 w-full tracking-wider flex flex-col items-center">
        <p className="text-sm sm:text-lg">
          Made by <em className="text-white">Huzefa Ratlam</em>
        </p>
        <p className="text-xs sm:text-lg">all rights reserved {year} &copy;</p>
      </div>
    </div>
  );
}

export default MobileAppNav;
