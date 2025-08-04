import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { createUser } from "../redux/reducers/weatherSlice";
function ProtectedRoutes({children}) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
        useEffect(
          function () {
            const name = localStorage.getItem("name") || "";
            if(!name) navigate('/login');
            dispatch(createUser({ name: name }));
          },
          [dispatch,navigate]
        );
    return (
       children
    )
}

export default ProtectedRoutes
