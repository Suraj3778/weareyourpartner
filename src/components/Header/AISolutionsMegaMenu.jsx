import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";
import "./AISolutionsMegaMenu.css";
import solutionImg from "../../assets/images/solution.jpg";

function AISolutionsMegaMenu() {
  const [active, setActive] = useState("sales");

  const menuItems = [
    {
      id: "sales",
      title: "Sales Transformation",
      children: [
        "Customer Insights",
        "Marketing",
        "Sales",
        "Project Operations",
        "Customer Portal",
      ],
    },

    {
      id: "finance",
      title: "Finance Optimization",
      children: [
        "Finance & Operations",
        "Project Accounting",
        "Budget Planning & Control",
        "Financial Insights",
        "Automation in Finance",
      ],
    },

    {
      id: "supply",
      title: "Supply Chain Modernization",
      children: [
        "Warehouse Management",
        "Inventory Management",
        "Procurement",
        "Manufacturing",
        "Logistics",
      ],
    },

    {
      id: "service",
      title: "Customer Service Enhancement",
      children: [
        "Customer Service",
        "Field Service",
        "Case Management",
        "Knowledge Base",
        "Support Automation",
      ],
    },

    {
      id: "ai",
      title: "AI Use Cases",
      children: [
        "Copilot",
        "Predictive Analytics",
        "Machine Learning",
        "Computer Vision",
        "Generative AI",
      ],
    },
  ];

  const activeMenu =
    menuItems.find((item) => item.id === active) || menuItems[0];

  return (
    <div className="ai-mega">
      {/* Left Panel */}
      <div className="ai-left">
        <img src={solutionImg} alt="Tailored Solutions" className="ai-image" />

        <h2>Tailored Solutions</h2>

        <p>
          Let's Make Ideas Happen – Your Journey to Excellence Begins with our
          Digital Transformation Solutions!
        </p>
      </div>

      {/* Center Panel */}
      <div className="ai-center">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={active === item.id ? "active" : ""}
            onMouseEnter={() => setActive(item.id)}
          >
            <span>{item.title}</span>

            <FiChevronRight size={18} />
          </button>
        ))}
      </div>

      {/* Right Panel */}
      <div className="ai-right">
        {activeMenu.children.map((item, index) => (
          <a href="#" key={index}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default AISolutionsMegaMenu;
