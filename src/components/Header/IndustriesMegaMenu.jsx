import { useState } from "react";
import "./IndustriesMegaMenu.css";
import industryImg from "../../assets/images/industry.jpg";

function IndustriesMegaMenu() {
  const [active, setActive] = useState("manufacturing");

  const menuData = {
    manufacturing: {
      title: "Manufacturing",
      items: [
        "Engineer to Order",
        "Project Manufacturing",
        "Electrical Equipment",
        "Assembly & Repetitive",
      ],
    },

    process: {
      title: "Process Manufacturing",
      items: [
        "Chemical Industry",
        "Pharmaceutical",
        "Food Processing",
        "Batch Manufacturing",
      ],
    },

    nonprofit: {
      title: "Non-profit",
      items: [
        "Donation Management",
        "Volunteer Management",
        "Grant Management",
        "Membership Portal",
      ],
    },

    ecommerce: {
      title: "E-commerce",
      items: [
        "Online Store",
        "Order Management",
        "Payment Gateway",
        "Shipping",
      ],
    },

    education: {
      title: "Education",
      items: [
        "Admissions",
        "Student Portal",
        "Course Management",
        "Examination",
      ],
    },

    healthcare: {
      title: "Healthcare",
      items: ["Hospital ERP", "Patient Records", "Appointment", "Billing"],
    },

    wholesale: {
      title: "Wholesale & Distribution",
      items: ["Warehouse", "Distribution", "Inventory", "Vendor Portal"],
    },

    food: {
      title: "Food & Beverages",
      items: ["Production", "Quality Control", "Batch Tracking", "Inventory"],
    },

    building: {
      title: "Building Materials",
      items: ["Construction ERP", "Projects", "Procurement", "Billing"],
    },

    insurance: {
      title: "Insurance & Investment",
      items: ["Policy Management", "Claims", "Customer Portal", "Analytics"],
    },

    pos: {
      title: "Point of Sale",
      items: ["Retail POS", "Barcode", "Payments", "Reports"],
    },
  };

  const leftMenu = [
    "manufacturing",
    "process",
    "nonprofit",
    "ecommerce",
    "education",
    "healthcare",
    "wholesale",
    "food",
    "building",
    "insurance",
    "pos",
  ];

  return (
    <div className="industries-mega">
      {/* Left */}

      <div className="industries-left">
        <img src={industryImg} alt="Industry" className="industry-image" />

        <h2>Industry-Led Solutions</h2>

        <p>
          Bridging Sectors, Empowering Progress: Unlock the Transformative IT
          Solutions for a Spectrum of Industries.
        </p>
      </div>

      {/* Center */}

      <div className="industries-center">
        {leftMenu.map((key) => (
          <button
            key={key}
            className={active === key ? "active" : ""}
            onMouseEnter={() => setActive(key)}
            onClick={() => setActive(key)}
          >
            <span>{menuData[key].title}</span>

            <span className="arrow">›</span>
          </button>
        ))}
      </div>

      {/* Right */}

      <div className="industries-right">
        {menuData[active].items.map((item) => (
          <a href="#" key={item}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default IndustriesMegaMenu;
