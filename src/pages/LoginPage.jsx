import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar"
import { createUser } from "../redux/reducers/weatherSlice";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ref = useRef();
  useEffect(function(){
    ref.current.focus();
  },[])
  const [value,setValue] = useState('');
    function handleSubmit(e){
      e.preventDefault();
      dispatch(createUser({ name: value }));
      localStorage.setItem('name',value);
      navigate('/app');
    }
    return (
      <div className="h-screen bg-[#111527] flex flex-col">
        <NavBar />
        <div className="flex-grow flex justify-center items-center">
          <form onSubmit={handleSubmit} className="rounded-3xl gap-12 lg:gap-0 lg:h-[90%] py-16 lg:py-0 lg:w-[50%] w-[95%] flex flex-col lg:justify-evenly justify-center items-center bg-[#18212F]  ">
            <div className="py-2 lg:px-16 px-10 bg-cyan-500 -skew-x-12">
              <header className="text-white skew-x-12 lg:text-4xl text-2xl tracking-widest">
                Create an account
              </header>
            </div>
            <div className="flex flex-col gap-3 ">
              <div className="flex flex-col lg:flex-row gap-3">
                <div className="w-[50%] relative">
                  <input required value={value} ref={ref} onChange={(e)=>setValue(e.target.value)} maxLength={10} type="text" placeholder="Name" className=" input" />
                  <i className="fa-solid fa-user absolute top-[50%] -translate-y-1/2 left-[1px] text-white bg-[#34495e] py-[1rem] px-[1rem] rounded-md "></i>
                </div>
                <div className="w-[50%] relative">
                  <input required
                    type="text"
                    placeholder="Last name"
                    className=" input"
                    value='example'
                  />
                  <i className="fa-solid fa-user absolute top-[50%] -translate-y-1/2 left-[1px] text-white  bg-[#34495e] py-[1rem] px-[1rem] rounded-md"></i>
                </div>
              </div>
              <div className="relative w-full ">
                <input required
                  type="email"
                  placeholder="email"
                  className="input w-full"
                  value='example@gmail.com'
                />
                <i className="fa-solid fa-envelope absolute top-[50%] -translate-y-1/2 left-[1px] text-white  bg-[#34495e] py-[1rem] px-[1rem] rounded-md"></i>
              </div>
              <div className="relative  w-full">
                <input required
                  type="password"
                  placeholder="password"
                  className="input w-full"
                  value='example'
                />
                <i className="fa-solid fa-lock absolute  top-[50%] -translate-y-1/2 left-[1px] text-white  bg-[#34495e] py-[1rem] px-[1rem] rounded-md"></i>
              </div>

              <div>
                <input required
                  id="check"
                  type="checkbox"
                  defaultChecked
                  className="scale-[1.5] ml-3 mt-3"
                />{" "}
                <label
                  htmlFor="check"
                  className="text-white tracking-widest ml-4"
                >
                  receive notifications
                </label>
              </div>
            </div>
            <button  className="text-white bg-blue-800 w-[70%] text-2xl py-3 rounded-xl tracking-widest hover:bg-blue-700 transition-all duration-300">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    );
}

export default LoginPage
