import { Link, NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';
import logo from '../assets/weather.webp';
function NavBar() {
    return (
      <nav className="lg:min-h-28 lg:max-h-28 p-3 lg:p-0 z-10 w-full  border-b-[1px] border-[#9ca3af28] flex items-center">
        <div className="flex justify-between  items-center w-full  ">
          <Link to="/" className="lg:ml-9 flex items-center gap-4">
            <img src={logo} alt="" className="lg:w-20 w-10 rounded-full " />
            <p className="text-xl lg:block hidden text-[#ffffff]  font-semibold tracking-widest">
              Weather Horizon
            </p>
          </Link>
          <div className="flex justify-evenly gap-5 tracking-widest text-white  lg:w-[40%] lg:text-xl items-center">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? `hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500 ${styles.active}`
                  : "hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500  "
              }
            >
              <i className="fa-solid fa-address-card hidden lg:inline"></i> About
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isActive
                  ? `hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500 ${styles.active}`
                  : "hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500  "
              }
            >
              <i className="fa-solid fa-coins hidden lg:inline"></i> Pricing
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive
                  ? `hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500 ${styles.active}`
                  : "hover:text-[#87A2FF] hover:cursor-pointer transition-all duration-300   border-b-[1px] border-transparent py-2 hover:border-blue-500  "
              }
            >
              <i className="fa-solid fa-user hidden lg:inline"></i> Login
            </NavLink>
          </div>
        </div>
      </nav>
    );
}

export default NavBar
