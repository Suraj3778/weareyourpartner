import "./AboutMegaMenu.css";
import aboutImg from "../../assets/images/about.jpg";

function AboutMegaMenu() {
  return (
    <div className="about-mega">
      {/* Left Panel */}
      <div className="about-left">
        <img src={aboutImg} alt="About DynaTech" className="about-image" />

        <h2>
          Discover DynaTech:
          <br />
          Where Innovation Meets Excellence
        </h2>

        <p>
          Leading innovation, delivering excellence, and empowering global
          success with tailored technology solutions.
        </p>
      </div>

      {/* Right */}

      <div className="about-content">
        <div className="about-card">
          <h3>About Us</h3>

          <p>Driven by Innovation, Committed to Excellence.</p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>

        <div className="about-card">
          <h3>Partners</h3>

          <p>Discover the partnerships that fuel our innovation.</p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>

        <div className="about-card">
          <h3>Leadership</h3>

          <p>Meet our visionary leaders and leadership team.</p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>

        <div className="about-card">
          <h3>Careers</h3>

          <p>Explore careers at DynaTech and grow with us.</p>

          <a href="/">
            Learn More
            <span>›</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default AboutMegaMenu;
