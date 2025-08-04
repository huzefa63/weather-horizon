import { Link, NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';
import logo from '../assets/weather.webp';
function NavBar() {
    return (
      <nav className="lg:min-h-28 lg:max-h-28 h-14  z-10 w-full  border-b-[1px] border-[#9ca3af28] flex items-center">
        <div className="flex justify-between  items-center w-full  ">
          <Link to="/" className="ml-9 flex items-center gap-4">
            <img src={logo} alt="" className="w-20 rounded-full " />
            <p className="text-xl  text-[#ffffff]  font-semibold tracking-widest">
              Weather Horizon
            </p>
          </Link>
          <div className="flex justify-evenly tracking-widest text-white  w-[40%] text-xl items-center">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? `hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500 ${styles.active}`
                  : "hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500  "
              }
            >
              <i className="fa-solid fa-address-card"></i> About
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isActive
                  ? `hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500 ${styles.active}`
                  : "hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500  "
              }
            >
              <i className="fa-solid fa-coins"></i> Pricing
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive
                  ? `hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500 ${styles.active}`
                  : "hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500  "
              }
            >
              <i className="fa-solid fa-user"></i> Login
            </NavLink>
          </div>
        </div>
      </nav>
    );
}

export default NavBar
