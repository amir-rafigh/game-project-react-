import { Link, NavLink, Outlet, Route, Routes } from "react-router-dom";
import MyNavbar from "../../components/navbar/navbar";
import { Button } from "react-bootstrap";
import "./about.css"

function About(){
    return(
        <div>
        <MyNavbar/>
        <h1>درباره ما</h1>

            <div className="btn_container">
            <Link  to="/about/js" className='button '>جاوااسکریپت</Link>
            <Link  className="button " to="/about/React">ری اکت</Link>
            <Link  className="button " to="/introduction">پایتون</Link>
            </div>
        <hr />
        <Outlet/>

      
        </div>
    )
} 
export default About;