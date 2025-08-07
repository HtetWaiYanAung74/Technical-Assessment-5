import { useState } from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import "./App.css";

const Reviews = () => {
    const reviews = [
      { name: 'John Li', image: '/images/John-Li.png', text: 'The Creator innovative ideas, strategic approach, and outstanding results have left a lasting impression on me as a blogger, making them a standout in the creative industry.' },
      { name: 'Amanda Steen', image: '/images/Amanda-Steen.png', text: 'The Creator innovative ideas, strategic approach, and outstanding results have left a lasting impression on me as a blogger, making them a standout in the creative industry.' },
      { name: 'Nicholas Love', image: '/images/Nicholas-Love.png', text: 'The Creator innovative ideas, strategic approach, and outstanding results have left a lasting impression on me as a blogger, making them a standout in the creative industry.' },
    ];
  
    const [current, setCurrent] = useState(0);
  
    const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
    const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  
    return (
      <section id="review" className="reviews">
        <p className="text-font">Hear from our customers from Top YouTube Channel</p>
        <div className="width-container">
          <h1 className="display-font">We've taught over <img src={"/images/person-1.png"} alt="Person 1" /> 3,000 creators how to <img src={"/images/person-2.png"} alt="Person 2" /> grow on any Platform <img src={"/images/person-3.png"} alt="Person 3" /></h1>
          <h1 className="display-font">Now we can do it for you</h1>
        </div>
        <div className="flex-row review-header-row">
          <h3 className="display-font">See what our famous clients write about us:</h3>
          <div className="button-group flex-row">
            <button onClick={prev}>
              <FaArrowLeftLong size="24px" className="prev" />
            </button>
            <button onClick={next}>
              <FaArrowRightLong size="24px" className="next" />
            </button>
          </div>
        </div>
        <div className="carousel-container">
          <div 
            className="carousel-track" 
            style={{ '--current-slide': current }}
          >
            {reviews.map((review, index) => (
              <div className={`review-card ${index === current ? 'active' : ''}`}  key={index}>
                <div className="reviewer-info">
                  <img src={review.image} alt={review.name} className="reviewer-image" />
                  <h4>{review.name}</h4>
                </div>
                <p>{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}

export default Reviews;