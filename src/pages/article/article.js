import Container from "react-bootstrap/esm/Container";
import MyNavbar from "../../components/navbar/navbar";
import Col from "react-bootstrap/esm/Col";
import Row from "react-bootstrap/esm/Row";
import { Carousel } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "./article.css";
import {articlenews} from "../../data"
import Cardhorizontal from "../../components/card horizintal/cardhorizontal"
import { useState } from "react";

function News(){



  let[img , setImg]=useState(articlenews)


    return(
        <div>
        <MyNavbar/>
        <Container>
            <Row>
            <Col lg="6">
        

                <div className="d-flex justify-content-between py-1" >
                <img style={{width:"48%"}}  className=" img-fluid" src="https://api2.zoomg.ir/media/671fe786715deaeaf96bb4d1"/>
                <img style={{width:"48%"}}  className=" img-fluid" src="https://api2.zoomg.ir/media/674da122337a34794d756c9e"/>
                </div>
                
                <Carousel  indicators={true} controls={true} interval={null}>
                    <Carousel.Item >
                      <img
                        className="d-block w-100"
                        src="https://api2.zoomg.ir/media/2022-11-best-gaming-phones-low-price-1-66cc7d0f2b5676090d029686?w=828&q=80"
                        alt="Single slide"
                      />
                       <div className="overlay"></div>
                      <Carousel.Caption>
                        <h3>بهترین گوشی های گیمینگ | از شیومی تا پرچداران اپل</h3>

                        <div className="d-flex justify-content-between text">
                        <p>مطالعه 25</p>
                        <p>1403/09/29</p>
                        </div>
                      </Carousel.Caption>
                    </Carousel.Item>

                    <Carousel.Item>
                      <img
                        className="d-block w-100"
                        src="https://api2.zoomg.ir/media/2024-7-switch-cyber-66cc7d122b5676090d02f7e7?w=828&q=80"
                        alt="Single slide"
                      />
                       <div className="overlay"></div>
                      <Carousel.Caption>
                      <h3>بهترین گوشی های گیمینگ | از شیومی تا پرچداران اپل</h3>
                      <div className="d-flex justify-content-between text">
                      <p>مطالعه 25</p>
                      <p>1403/09/29</p>
                      </div>
                      </Carousel.Caption>
                    </Carousel.Item>
                    </Carousel>  

                    
                    <div className="pt-3 d-flex justify-content-between">
                    
                    <img style={{width:"48%"}}  className=" img-fluid" src="https://api2.zoomg.ir/media/gtasanandreascover-6708e0bedf1884373c4a95f9?w=828&q=80"/>
                    <img style={{width:"48%"}}  className=" img-fluid" src="https://api2.zoomg.ir/media/topkoreanhorrormovies-66ec54980c44454dd7421c77?w=828&q=80"/>

                    </div>

            </Col>

            <Col className="my-4" lg="6">
            
            {img.map(x=>  <Cardhorizontal {...x}/>
                        )}
            </Col>

            </Row>





            


   
        </Container> 
        </div>
    )
}
export default News;