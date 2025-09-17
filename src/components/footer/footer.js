import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import "./footer.css"

function Footer(){
    return(
        <footer>
        <Container>
            <Row className="py-4">
                <Col >
                    <h1>اَمیر رفیق</h1>
                    <p>به امید موفقیت های تمام بچه های با استعداد ایران</p>
                </Col>
                <Col style={{textAlign:"left"}}>
                    <img src="https://cdn.zarinpal.com/badges/trustLogo/1.svg" alt="زرین پال" />
                </Col>
            </Row>
        </Container>
        </footer>
    )
}
export default Footer;