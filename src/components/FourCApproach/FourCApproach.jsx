import { useState, useEffect } from "react";
import "./FourCApproach.css";

import approachData from "./approachData";
import FloatingSquares from "./FloatingSquares";
import CircleProgress from "./CircleProgress";

function FourCApproach() {
  const [active, setActive] = useState(1);
  const [isScrolling, setIsScrolling] = useState(false);

  const current = approachData.find((item) => item.id === active);

  useEffect(() => {
    const handleWheel = (e) => {
      const section = document.querySelector(".fourc");
      if (!section) return;

      const rect = section.getBoundingClientRect();

      // Work only when section is visible
      if (rect.top > 100 || rect.bottom < window.innerHeight - 100) {
        return;
      }

      // Last step → allow page scroll down
      if (active === 4 && e.deltaY > 0) {
        return;
      }

      // First step → allow page scroll up
      if (active === 1 && e.deltaY < 0) {
        return;
      }

      e.preventDefault();

      if (isScrolling) return;

      setIsScrolling(true);

      if (e.deltaY > 0) {
        setActive((prev) => Math.min(prev + 1, 4));
      } else {
        setActive((prev) => Math.max(prev - 1, 1));
      }

      setTimeout(() => {
        setIsScrolling(false);
      }, 700);
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [active, isScrolling]);

  return (
    <section className="fourc">
      <FloatingSquares />

      <div className="fourc-container">
        {/* Left Circle */}
        <CircleProgress activeStep={active} onStepChange={setActive} />

        {/* Right Content */}
        <div key={active} className="content fade-content">
          <h2>{current.title}</h2>

          <p>{current.description}</p>

          <ul>
            {current.points.map((item, index) => (
              <li key={index} className={item.highlight ? "highlight" : ""}>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default FourCApproach;
