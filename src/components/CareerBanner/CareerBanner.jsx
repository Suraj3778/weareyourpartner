import "./CareerBanner.css";
import careerVideo from "../../assets/videos/career.mp4";

function CareerBanner() {
  return (
    <section className="career-banner">
      <video className="career-video" autoPlay muted loop playsInline>
        <source src={careerVideo} type="video/mp4" />
      </video>

      <div className="career-overlay"></div>

      <div className="career-content">
        <h2>Reimagine Your Career</h2>

        <p>
          At DynaTech, our people of change are the true catalysts for every
          significant revolution. Through collective collaboration, we strive to
          develop and enhance technology and human aptitude.
        </p>

        <p>
          As a leading Microsoft solutions partner in technology and innovation,
          we offer exciting career opportunities that empower you to thrive,
          learn, and make a meaningful impact.
        </p>

        <p>
          Explore the possibilities and discover your path to success at
          DynaTech Systems.
        </p>

        <button>Join Us Now!</button>
      </div>
    </section>
  );
}

export default CareerBanner;
