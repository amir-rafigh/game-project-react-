import Container from "react-bootstrap/esm/Container";
import MyNavbar from "../../components/navbar/navbar";
import Col from "react-bootstrap/esm/Col";
import Row from "react-bootstrap/esm/Row"
import Front_end_img from "../../assets/images/Front-end.svg"
import gamming_svg from "../../assets/images/gaming.svg"
import MyCards from "../../components/card/card";
import { useState } from "react";
import Footer from "../../components/footer/footer";
import {info} from "../../data"
import { Link } from "react-router-dom";

function Home(){
   let[infogame , setiIfogame]=useState(info)

    return(
        
        <div>
        <MyNavbar/>
        <Container fluid="md">
            <Row   className="my-5 align-items-center">
                <Col lg={6}>
                    <h1>....وبسایت امیر رفیق</h1>
                    <p  style={{textAlign:"justify" , fontWeight:"600"}}>
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
                    </p>
                </Col>
                <Col  lg={6}   className="py-4">
                    <img src={gamming_svg} className="img-fluid"/>
                </Col>
              
            </Row>
            <Row className="my-5 ">
                <h1 className="py-4">طراحی وبسایت بازی های پایان یافته</h1>       
                {infogame.map(x=>( 
                <Col className="py-4" key={x.id} md={6} lg={4} xl={3}>

                <MyCards {...x}/>
                
                </Col>
                ))
                   
                }

          
       
            </Row>
          
        </Container>
        <Footer/>
        </div>
        
    )
}
export default Home; 