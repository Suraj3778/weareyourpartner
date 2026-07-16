import { FaArrowRight } from "react-icons/fa";
import "./Industries.css";

function IndustryCard({ image, title, description }) {
  return (
    <div className="industry-card">
      <div className="industry-image">
        <img src={image} alt={title} />
      </div>

      <div className="industry-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <a href="/" className="read-more">
          Read More
          <FaArrowRight />
        </a>
      </div>
    </div>
  );
}

export default IndustryCard;
