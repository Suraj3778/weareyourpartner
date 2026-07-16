import { useEffect, useState } from "react";
import "./Hero.css";

import video1 from "../../assets/videos/video1.mp4";
import video2 from "../../assets/videos/video2.mp4";
import video3 from "../../assets/videos/video3.mp4";
import video4 from "../../assets/videos/video4.mp4";

import microsoftLogo from "../../assets/images/microsoft.png";

const slides = [
  {
    video: video1,
    title:
      " Leverage Al-powered cloud solutions to optimize operations & drive efficiency",
    label: "Cloud Enablement",
  },
  {
    video: video2,
    title:
      "Utilize Al-driven insights and intelligent scheduling to enhance decisions",
    label: "Business Process Automation",
  },
  {
    video: video3,
    title:
      "Automate workflows with Al-powered tools to reduce errors and delays",
    label: "Collaboration",
  },
  {
    video: video4,
    title: "Microsoft Dynamics 365 Partner to build future-ready business solutions",
    label: "Dynamics 365 Partner",
  },
];

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 8000);

    return () => clearTimeout(timer);
  }, [active]);

  const currentSlide = slides[active];

  return (
    <section className="hero">
      <video
        key={active}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={currentSlide.video} type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-text">
          <h1>{currentSlide.title}</h1>
        </div>

        <img
          src={microsoftLogo}
          alt="Microsoft Solutions Partner"
          className="hero-ms-logo"
        />

        <div className="hero-bottom">
          <div className="hero-progress">
            <div key={active} className="hero-progress-fill"></div>
          </div>

          <div className="hero-tabs">
            {slides.map((slide, index) => (
              <button
                key={index}
                className={`hero-tab ${active === index ? "active" : ""}`}
                onClick={() => setActive(index)}
              >
                <span>{index + 1}</span>
                <p>{slide.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
