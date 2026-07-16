import { useState } from "react";
import { TbTopologyStar3 } from "react-icons/tb";

import "./AIServicesShowcase.css";
import servicesData from "./servicesData";

function AIServicesShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section className="services-showcase" onMouseLeave={() => setActive(-1)}>
      {servicesData.map((item, index) => (
        <div
          key={item.id}
          className={`service-card ${active === index ? "active" : ""}`}
          onMouseEnter={() => setActive(index)}
          style={{
            backgroundImage: `url(${item.image})`,
          }}
        >
          {/* Overlay */}
          <div className="service-overlay"></div>

          {/* Expanded Content */}
          <div className="service-content">
            {/* Center Heading */}
            <div className="service-heading">
              <TbTopologyStar3 className="center-icon" size={42} />

              <h2>{item.title}</h2>
            </div>

            {/* Top Left */}
            {item.points[0] && (
              <span className="feature top-left">{item.points[0]}</span>
            )}

            {/* Top Right */}
            {item.points[1] && (
              <span className="feature top-right">{item.points[1]}</span>
            )}

            {/* Left */}
            {item.points[2] && (
              <span className="feature left">{item.points[2]}</span>
            )}

            {/* Right */}
            {item.points[3] && (
              <span className="feature right">{item.points[3]}</span>
            )}

            {/* Bottom Left */}
            {item.points[4] && (
              <span className="feature bottom-left">{item.points[4]}</span>
            )}

            {/* Bottom Right */}
            {item.points[5] && (
              <span className="feature bottom-right">{item.points[5]}</span>
            )}
          </div>

          {/* Bottom Image Title */}
          <div
            className={`image-title ${active === index ? "hide-title" : ""}`}
          >
            {item.short}
          </div>

          {/* Vertical Title */}
          <div
            className={`vertical-name ${active === index ? "hide-title" : ""}`}
          >
            {item.short}
          </div>
        </div>
      ))}
    </section>
  );
}

export default AIServicesShowcase;
