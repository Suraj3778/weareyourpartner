import "./InsightsMegaMenu.css";
import insightsImg from "../../assets/images/insights.jpg";

function InsightsMegaMenu() {
  return (
    <div className="insights-mega">
      {/* Left */}
      <div className="insights-left">
        <img
          src={insightsImg}
          alt="Insights"
          className="insights-image"
        />

        <h2>Explore our Insights Hub</h2>

        <p>
          Dive into expert blogs, case studies and whitepapers designed
          to keep you ahead in the industry.
        </p>
      </div>

      {/* Right */}
      <div className="insights-content">

        <div className="insight-column">
          <h3>Blogs</h3>

          <p>
            Stay Updated with Industry Trends & Expert Insights.
          </p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>

        <div className="insight-column">
          <h3>Events & Webinars</h3>

          <p>
            Meet Our Experts at Global Events.
          </p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>

        <div className="insight-column">
          <h3>Case Studies</h3>

          <p>
            Explore our customer success stories and digital
            transformation journeys.
          </p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>

      </div>
    </div>
  );
}

export default InsightsMegaMenu;