import { Link, Outlet } from "react-router-dom";
import MyNavbar from "../navbar/navbar";

function Javascript(){
    return(
        <div>            
            <Link to={"/about/js/lm"}>جاوااسکریپت</Link>
            <hr />
            <Outlet/>

        </div>
        
    )
}
export default Javascript;