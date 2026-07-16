import { useState } from "react";
import "./ServicesMegaMenu.css";
import servicesImg from "../../assets/images/services.jpg";
import { FiChevronRight } from "react-icons/fi";

function ServicesMegaMenu() {
  const [active, setActive] = useState("consulting");

  const menuData = {
    consulting: [
      "Audit",
      "Cloud Enablement",
      "Business Process Reengineering",
      "ERP & CRM Consulting",
    ],

    data: [
      "Power BI",
      "Data Warehouse",
      "Business Intelligence",
      "Data Analytics",
      "Data Engineering",
    ],

    strategy: [
      "Digital Roadmap",
      "Technology Consulting",
      "Enterprise Architecture",
      "Innovation Strategy",
      "Transformation Planning",
    ],

    implementation: [
      "ERP Implementation",
      "CRM Implementation",
      "Dynamics 365",
      "Migration",
      "Integration",
    ],

    managed: [
      "24×7 Support",
      "Application Maintenance",
      "Cloud Monitoring",
      "Security",
      "Performance Optimization",
    ],
  };

  const leftMenu = [
    {
      key: "consulting",
      title: "Consulting",
    },
    {
      key: "data",
      title: "Data & BI",
    },
    {
      key: "strategy",
      title: "Enterprise Digital Strategy",
    },
    {
      key: "implementation",
      title: "Implementation",
    },
    {
      key: "managed",
      title: "D365 Managed Services",
    },
  ];

  return (
    <div className="services-mega">
      {/* Left */}
      <div className="services-left">
        <img src={servicesImg} alt="Services" className="services-image" />

        <h2>Integrated Services</h2>

        <p>
          Explore our set of services crafted for your unique requirements,
          ensuring the personalized touch for your exceptional experiences.
        </p>
      </div>

      {/* Center */}
      <div className="services-center">
        {leftMenu.map((item) => (
          <button
            key={item.key}
            className={active === item.key ? "active" : ""}
            onMouseEnter={() => setActive(item.key)}
          >
            <span>{item.title}</span>
            <FiChevronRight className="arrow" />
          </button>
        ))}
      </div>

      {/* Right */}
      <div className="services-right">
        {menuData[active].map((item, index) => (
          <a href="#" key={index}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default ServicesMegaMenu;
