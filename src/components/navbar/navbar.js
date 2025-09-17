import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { NavLink } from 'react-router-dom';
import "./navbar.css"
import { useState } from 'react';
import { isLogin } from '../../utils';

function MyNavbar(){  
    const expand = "md"
    // let[loginstatus , setLoginstatus]=useState(isLogin()?"خروج":"ورود");
    function logout(){
      document.cookie = "username=John Smith; expires=Thu, 18 Dec 2013 12:00:00 UTC; path=/";
    }
    return(
        <Navbar style={{backgroundColor : "rgb(186,182,253)"}}  expand={expand} className="body-tertiary mb-3">
        <Container fluid>
          <Navbar.Brand href="/">Game Rafigh</Navbar.Brand>
          <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
          <Navbar.Offcanvas
            id={`offcanvasNavbar-expand-${expand}`}
            aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
            placement="start"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                Offcanvas
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav style={{fontSize:"18px" , fontWeight:"600"}} className="justify-content-end flex-grow-1 pe-3">
              <NavLink to={"/"} className={"nav-link"}>خانه</NavLink>             
              <NavLink to={"/about"} className={"nav-link"}>درباره ما</NavLink>             
              <NavLink to={"/news"} className={"nav-link"}>اَخبار</NavLink>             
              <NavLink to={"/panel"} className={"nav-link"}>پنل</NavLink>
              <NavLink onClick={logout} to={"/Login"} className={"nav-link"}>{isLogin()?"خروج":"ورود"}</NavLink>
              </Nav>
             
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    )
}
export default MyNavbar;