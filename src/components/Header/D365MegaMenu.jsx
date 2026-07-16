import { useState } from "react";
import "./D365MegaMenu.css";
import d365Img from "../../assets/images/d365.jpg";

function D365MegaMenu() {
  const [active, setActive] = useState("ecommerce");

  const menuData = {
    ecommerce: [
      "Security Tool for D365",
      "Payment Gateway Connector",
      "BI for D365",
      "CPQ for D365 CRM",
      "Customer & Dealer Portal",
    ],

    survey: [
      "Survey Templates",
      "Feedback Dashboard",
      "Customer Satisfaction",
      "NPS Analytics",
      "Reports",
    ],

    shipping: [
      "FedEx Connector",
      "UPS Connector",
      "DHL Connector",
      "BlueDart Connector",
      "Tracking Portal",
    ],

    api: [
      "REST APIs",
      "Authentication",
      "Webhook Integration",
      "Azure Functions",
      "Power Platform",
    ],

    vendor: [
      "Vendor Portal",
      "Purchase Orders",
      "Supplier Collaboration",
      "Vendor Analytics",
    ],

    expense: [
      "Expense Approval",
      "Travel Expenses",
      "Receipts",
      "Policy Management",
    ],

    nonprofit: [
      "Donation Management",
      "Fundraising",
      "Volunteer Portal",
      "Grant Management",
    ],

    pricing: [
      "Pricing Engine",
      "Discount Rules",
      "Promotions",
      "Sales Schemes",
    ],

    power: [
      "Power Automate",
      "DocuSign",
      "Power Apps",
      "Power BI",
    ],

    storage: [
      "Azure Blob",
      "Azure Backup",
      "Azure Archive",
      "Azure CDN",
    ],
  };

  const leftMenu = [
    { key: "ecommerce", title: "E-commerce Connector" },
    { key: "survey", title: "Survey & Feedback Management Tool" },
    { key: "shipping", title: "Shipping Carrier Connector" },
    { key: "api", title: "D365 APIs" },
    { key: "vendor", title: "Vendor Collaboration" },
    { key: "expense", title: "Expense Management" },
    { key: "nonprofit", title: "Not-for-Profit" },
    { key: "pricing", title: "Pricing and Schemes" },
    {
      key: "power",
      title: "Power Automate Integration of DocuSign with D365 CRM",
    },
    { key: "storage", title: "Azure Blob Storage" },
  ];

  return (
    <div className="d365-mega">

      {/* Left */}
      <div className="d365-left">
        <img
          src={d365Img}
          alt="D365 Accelerators"
          className="d365-image"
        />

        <h2>Intuitive Products</h2>

        <p>
          Maximizing Business Potential: Redefine Business Operations with
          DynaTech's game-changing products.
        </p>
      </div>

      {/* Center */}
      <div className="d365-center">
        {leftMenu.map((item) => (
          <button
            key={item.key}
            className={active === item.key ? "active" : ""}
            onMouseEnter={() => setActive(item.key)}
          >
            <span>{item.title}</span>
            <span>›</span>
          </button>
        ))}
      </div>

      {/* Right */}
      <div className="d365-right">
        {menuData[active].map((item, index) => (
          <a href="#" key={index}>
            {item}
          </a>
        ))}
      </div>

    </div>
  );
}

export default D365MegaMenu;