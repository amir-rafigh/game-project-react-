import { Card, Col, Row } from "react-bootstrap";
import "./cardhorizontal.css"

function Cardhorizontal({text,img}){
    return(
        <Card className="mb-3" >
        <Row className="g-0">
          <Col md={4}>
            <Card.Img className="img-fluid w-100" variant="top" src={img} />
          </Col>
          <Col md={8}>
            <Card.Body>
              <Card.Text>
                <p style={{fontSize:"28px"}}>
                {text}
                </p>
              </Card.Text>             
            </Card.Body>
          </Col>
        </Row>
      </Card>
    )
}
export default Cardhorizontal;