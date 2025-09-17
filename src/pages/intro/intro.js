import { Link } from "react-router-dom";
import MyNavbar from "../../components/navbar/navbar";

function Intro(){
    return(
        <>
        <MyNavbar/>
        <div>
            <h1>intro</h1>
            <h5> ipsum, dolor sit amet consectetur adipisicing elit. Fugit nulla aliquid optio non in mollitia magni ad obcaecati aperiam, explicabo, voluptas maiores dolores voluptatem praesentium earum. Voluptatum vitae aspernatur aut!</h5>
        </div>
        <Link to={"/about"}>برگشت</Link>
        </>
    )
}
export default Intro