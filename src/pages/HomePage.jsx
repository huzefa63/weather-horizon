/* eslint-disable react/no-unescaped-entities */
import { NavLink } from 'react-router-dom';
import image from '../assets/background.jpg';
import NavBar from '../components/NavBar';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createUser } from '../redux/reducers/weatherSlice';
function HomePage() {
  const dispatch = useDispatch();
  useEffect(function(){
    const name = localStorage.getItem('name') || '';
    dispatch(createUser({name:name}));
  },[dispatch])
    return (
      <div className="h-screen flex flex-col relative">
        <NavBar />
        {/* <div className='h-full absolute'> */}
          <div
            className="absolute w-full  h-screen"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize:'cover',
              backgroundPosition: "center",
            }}
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[#0000008e]"></div>
          {/* </div> */}
        </div>
        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2  lg:w-[70%] w-[90%] flex flex-col items-center gap-7">
          <h1
            className="lg:text-4xl text-2xl text-center flex flex-col gap-3 backdrop-blur-[1px] text-white font-semibold tracking-widest "
            style={{ textShadow: "2px 2px 5px rgba(0, 0, 0, 0.5)" }}
          >
            "Bringing the Sky to Your Screen <br />{" "}
            <span>Real-Time Weather at Your Fingertips."</span>
          </h1>
          <NavLink to='/app'>
            <button className="bg-blue-900 hover:bg-blue-950 transition-all duration-300 text-white lg:text-2xl text-xl lg:py-5 lg:px-6 p-4 rounded-2xl tracking-widest">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>{" "}
              Navigate To App
            </button>
          </NavLink>
        </div>
      </div>
    );
}

export default HomePage
