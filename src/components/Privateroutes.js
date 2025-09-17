import MyNavbar from "./navbar/navbar";
import { Navigate } from "react-router-dom";
import { isLogin } from "../utils";

function Privateroutes({children}){
    return(
        <>
        {isLogin()?children:<Navigate to={"/Login"}/>}
        </>
    )
}
export default Privateroutes; 