import Home from "./pages/Home/home"
import About from "./pages/About/about"
import News from "./pages/article/article"
import Course from "./pages/course/course"
import Login from "./pages/Login/login"
import Panel from "./pages/Panel/panel"
import { Children } from "react"
import Javascript from "./components/javascript/javascript"
import Setting from "./pages/setting"
import Privateroutes from "./components/Privateroutes"
import Intro from "./pages/intro/intro"

let route_route=[

        {path:"/" , element:<Home/>},
        {path:"/about" , element:<About/> , children:[
          {path:"php" , element:<p className="routes">پایتون</p>},
          {path:"js" , element:<Javascript/> , Children:[
            {path:"lm" , element:<p>جاوااسکریپت فرزند</p>}
          ]},
          {path:"React" , element: <p className="routes">ری اکت</p>}
        ]},
        { path:"/news" , element:<News />},
        { path:"/course/:courseId" , element:<Course/>},
        { path:"/login", element: <Login/>},
        { path:"/panel" , element:<Privateroutes> <Panel/> </Privateroutes>},
        { path:"/Setting" , element:<Privateroutes> <Setting/>  </Privateroutes>},
        {path:"/introduction" , element:<Intro/>}
      ]
      
export default route_route