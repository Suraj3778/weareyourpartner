import "./Milestones.css";
import { useEffect, useRef, useState } from "react";
import { FaUsers, FaBriefcase, FaGlobeAsia, FaRocket } from "react-icons/fa";

const milestones = [
  {
    icon: <FaUsers />,
    value: 100,
    suffix: "+",
    title: "Clients",
  },
  {
    icon: <FaBriefcase />,
    value: 500,
    suffix: "+",
    title: "Expert Minds",
  },
  {
    icon: <FaGlobeAsia />,
    value: 5,
    suffix: "",
    title: "Locations",
  },
  {
    icon: <FaRocket />,
    value: 150,
    suffix: "+",
    title: "Projects",
  },
];

function Counter({ end, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;

        started.current = true;

        let start = 0;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;

          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
      },
      {
        threshold: 0.4,
      },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function Milestones() {
  return (
    <section className="milestones">
      <div className="milestones-container">
        <h2>DynaTech's Key Milestones</h2>

        <p>
          DynaTech is steered by guiding principles that drive our
          responsibilities toward our clients, employees, and partners. As an
          award winning company and as a leading
          <strong> Microsoft Dynamics Partner</strong>, we value these
          principles and sustain lasting industry relationships with successful
          projects across geographies.
        </p>

        <div className="milestone-grid">
          {milestones.map((item, index) => (
            <div className="milestone-card" key={index}>
              <div className="icon-circle">{item.icon}</div>

              <h3>
                <Counter end={item.value} suffix={item.suffix} /> {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Milestones;
