import { useState } from "react";
import {
  FaBolt,
  FaFileAlt,
  FaRobot,
  FaUsers,
  FaChartLine,
  FaBrain,
  FaComments,
} from "react-icons/fa";

import "./AIShowcase.css";
import showcaseData from "./showcaseData";

const leftIcons = [FaRobot, FaUsers, FaChartLine];

const rightIcons = [FaBrain, FaComments, FaRobot];

function AIShowcase() {
  const [active, setActive] = useState(null);

  return (
    <section className="showcase" onMouseLeave={() => setActive(null)}>
      {showcaseData.map((item, index) => (
        <div
          key={item.id}
          className={`card card-${index + 1} ${
            active === index ? "active" : ""
          }`}
          style={{
            backgroundImage: `url(${item.image})`,
          }}
          onMouseEnter={() => setActive(index)}
        >
          <div className="overlay"></div>

          <div className="card-content">
            <FaBolt className="icon top-icon" />

            {/* Left Side */}

            <div className="point top-left">
              {(() => {
                const Icon = leftIcons[0];
                return <Icon className="point-icon" />;
              })()}
              <p>{item.points[0]}</p>
            </div>

            <div className="point left">
              {(() => {
                const Icon = leftIcons[1];
                return <Icon className="point-icon" />;
              })()}
              <p>{item.points[1]}</p>
            </div>

            <div className="point bottom-left">
              {(() => {
                const Icon = leftIcons[2];
                return <Icon className="point-icon" />;
              })()}
              <p>{item.points[2]}</p>
            </div>

            <h2>{item.title}</h2>

            <FaFileAlt className="icon bottom-icon" />

            {/* Right Side */}

            <div className="point top-right">
              {(() => {
                const Icon = rightIcons[0];
                return <Icon className="point-icon" />;
              })()}
              <p>{item.points[3]}</p>
            </div>

            <div className="point right">
              {(() => {
                const Icon = rightIcons[1];
                return <Icon className="point-icon" />;
              })()}
              <p>{item.points[4]}</p>
            </div>

            <div className="point bottom-right">
              {(() => {
                const Icon = rightIcons[2];
                return <Icon className="point-icon" />;
              })()}
              <p>{item.points[5]}</p>
            </div>
          </div>

          <div className="bottom-title">{item.short}</div>

          <div className="vertical-title">{item.short}</div>
        </div>
      ))}
    </section>
  );
}

export default AIShowcase;
