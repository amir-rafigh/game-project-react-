import './App.css';
import {useRoutes} from "react-router-dom"
import route_route from './Routes';


function App() {

    let routess = useRoutes(route_route)

    return(routess);
}

export default App;
