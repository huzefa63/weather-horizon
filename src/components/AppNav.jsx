import styles from './AppNav.module.css'
import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/weather.webp'
function AppNav() {
    // const year = new Date().getFullYear();
    const navigate = useNavigate();
    return (
      <div className="h-screen hidden lg:flex bg-[#18212f]/30 w-16 border-r border-r-[#1f2937]  flex-col items-center">
        <div className="flex items-center mt-5 flex-col gap-2">
          <img
            src={logo}
            alt="app logo"
            className="w-[35%] hover:cursor-pointer rounded-full shadow-2xl "
            style={{ boxShadow: "0 0 5px 1px #6666" }}
            onClick={() => navigate("/")}
          />
          {/* <p
            onClick={() => navigate("/")}
            className="text-[#e5e7eb] tracking-widest text-lg hover:cursor-pointer"
          >
            Weather Horizon
          </p> */}
        </div>
        <div className="   text-white h-[40%] flex gap-4 justify-center w-full ">
          <div className="flex flex-col  gap-4 justify-center items-center w-[80%] overflow-hidden">
            <NavLink
              to="forecast"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active} hover:bg-[#E3F6F5]/50 hover:cursor-pointer `
                  : `${styles.navLink} hover:bg-[#E3F6F5]/50 hover:cursor-pointer `
              }
            >
              🛰️
              {/* 🛰️ Forecast */}
            </NavLink>

            <NavLink
              to="weekly"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active} hover:bg-[#E3F6F5]/50 hover:cursor-pointer `
                  : `${styles.navLink} hover:bg-[#E3F6F5]/50 hover:cursor-pointer `
              }
            >
              📅
              {/* 📅 Weekly */}
            </NavLink>
            <NavLink
              to="map"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active} hover:bg-[#E3F6F5]/50 hover:cursor-pointer  `
                  : `${styles.navLink} hover:bg-[#E3F6F5]/50 hover:cursor-pointer  `
              }
            >
              🌐
              {/* 🌐 Map */}
            </NavLink>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.active} hover:bg-[#E3F6F5]/50 hover:cursor-pointer `
                  : `${styles.navLink} hover:bg-[#E3F6F5]/50 hover:cursor-pointer `
              }
            >
              <i className="fa-solid fa-home mr-1 text-sm ml-[0.20rem]"></i>{" "}
              {/* Home */}
            </NavLink>
          </div>
        </div>
        <div className="flex justify-center w-full mt-auto">
          <button
            onClick={() => {
              navigate("/");
              localStorage.setItem("name", "");
            }}
            className="bg-red-500 mb-5 w-[80%] text-center text-white font-bold py-2 px- rounded-lg shadow-md hover:bg-red-600 hover:-translate-y-1 transition transform duration-300"
          >
            <i className="fa-solid fa-arrow-right-from-bracket "></i>
            {/* Logout */}
          </button>
        </div>
        {/* <div className="text-[#e5e7eba8] text-sm tracking-wider flex flex-col items-center">
          <p>
            Made by <em className="text-white">Huzefa Ratlam</em>
          </p>
        </div> */}
      </div>
    );
}

export default AppNav