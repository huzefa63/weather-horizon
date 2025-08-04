import { useEffect } from "react";
import { useDispatch } from "react-redux"
import { clearError } from "../redux/reducers/weatherSlice";

function Error() {
    const dispatch = useDispatch();
    useEffect(function(){
        setTimeout(() => {
            dispatch(clearError());
        }, 3000);
    },[dispatch])
    return (
        <div className="bg-[#18212f] flex flex-col gap-3 justify-center items-center border rounded-2xl transition-all duration-300 border-blue-300 h-[20%] w-[35%] absolute top-[15%] left-[37%]   z-50">
            <h1 className="text-xl tracking-widest">Unable to Find Weather.</h1>
            <h1 className="text-lg tracking-widest">search with appropriate place name</h1>
        </div>
    )
}

export default Error
