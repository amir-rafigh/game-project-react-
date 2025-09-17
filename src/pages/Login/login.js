import { useState } from "react";
import MyNavbar from "../../components/navbar/navbar";
import "./login.css"
import 'bootstrap-icons/font/bootstrap-icons.css';
import Swal from 'sweetalert2'
import { createCookie, useNavigate } from "react-router-dom";


function Login(){

    let[username , setUsername] = useState("");
    let[password , setPassword] = useState("");
    let navigate = useNavigate();
    let submit =()=>{
        if(username === "amir_rafigh" && password === "011010"){
          document.cookie = "username=amir_rafigh , password=011010; expires=Thu, 18 Dec 2033 12:00:00 UTC; path=/";
          navigate("/panel")
        }
        else{
            Swal.fire({
                title: 'Error!',
                text: 'Do you want to continue',
                icon: 'error',
                confirmButtonText: 'Cool'
              })
        }

    }

    return(

        <div>
        <MyNavbar/>
        

        <div className="container">
          <div className="row">
            <div className="Absolute-Center is-Responsive">
              <div className="col-sm-12 col-md-10 col-md-offset-1">
                <form action="" id="loginForm">
                  <div className="form-group input-group">
                  <span className="input-group-text">
                        <i className="bi bi-person-fill-lock"></i>
                    </span>
                    <input onChange={(x)=>setUsername(x.target.value)} style={{textAlign:"left"}} className="form-control" type="text" name='username' placeholder="username"/>          
                  </div>
                  <div className="form-group input-group">
                  <span className="input-group-text">
                        <i class="bi bi-lock-fill"></i>
                    </span>
                    <input onChange={(x)=>{setPassword(x.target.value)}} style={{textAlign:"left"}} className="form-control" type="password" name='password' placeholder="password"/>     
                  </div>
                  <div className="checkbox">
                    <label>
                      <input type="checkbox"/> I agree to the <a href="#">Terms and Conditions</a>
                    </label>
                  </div>
                  <div className="form-group login">
                    <button onClick={submit} type="button" className="btn btn-def btn-block">Login</button>
                  </div>
                  <div className="form-group text-center">
                    <a href="#">Forgot Password</a>&nbsp;|&nbsp;<a href="#">Support</a>
                  </div>
                </form>        
              </div>  
            </div>    
          </div>
        </div>
    
       
        </div>
        
    )
}
export default Login;