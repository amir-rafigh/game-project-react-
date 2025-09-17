import { useParams } from "react-router-dom";
import MyNavbar from "../../components/navbar/navbar";
import { useState } from "react";
import {info} from "../../data"
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import "./course.css"
import Carousel from 'react-bootstrap/Carousel';


function Course(){
     let courseId = useParams().courseId;    
     let infogame = info.find(x=>x.id == courseId )
     console.log(infogame)
 
    return(
        <div>
            <MyNavbar/>
            <Container>
                <Row className="align-items-center">
                    <Col  lg={6}>
                     <img className="img-fluid" src={infogame.imgurl}/>
                    </Col>
                    <Col className="py-5" lg={6}>
                    <h1>{infogame.title}</h1>
                    <p style={{fontFamily:"lalezar" , fontSize:"25px"}}>{infogame.author}</p>
                    <p style={{textAlign:"justify"}}>
                        <b>
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.                        
                        </b>
                    </p>
                    </Col>
                </Row>


                <Row>

                <Carousel fade>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={infogame.img_1}
          alt="First slide"
        />
       
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={infogame.img_2}
          alt="Second slide"
        />
       
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={infogame.img_3}
          alt="Third slide"
        />        
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={infogame.img_4}
          alt="fourth slide"
        />
       
      </Carousel.Item>
    </Carousel>



                </Row>
                <Row>
                    <h1 className="my-5">تریلر بازی</h1>                  
                   

                            <div className="h_iframe-aparat_embed_frame">
                               <span style={{ display: "block", paddingTop: "60.25%" }}></span>
                               <iframe
                                 src={infogame.src}
                                 allowFullScreen
                                 webkitallowfullscreen="true"
                                 mozallowfullscreen="true"
                                 title="آپارات ویدئو"
                               ></iframe>
                             </div>

                   
                    
                 
                </Row>
             
            </Container>
              
        </div>
    )
}
export default Course;