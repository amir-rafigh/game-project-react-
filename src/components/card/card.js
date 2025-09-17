import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import "./card.css"

function  MyCards({ id,imgurl , title}){
    return(
        
        <Card>
        <Card.Img variant="top" src={imgurl} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>
            Some quick example text to build on the card title and make up the
            bulk of the card's content.
          </Card.Text>
          <Button style={{fontWeight:"600"}} variant="primary">
            <Link className='download-btn' to={`/course/${id}`}>دانلود بازی</Link>
          </Button>
        </Card.Body>
      </Card>
        
    )
}
export default MyCards;