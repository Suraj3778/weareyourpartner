import ai from "../../assets/images/artificial-intelligence.jpg";
import process from "../../assets/images/business-process.jpg";
import data from "../../assets/images/data-engineering.jpg";
import power from "../../assets/images/power-platform.jpg";

const servicesData = [
  {
    id: 1,
    title: "ARTIFICIAL INTELLIGENCE",
    short: "Artificial Intelligence",
    image: ai,
    points: [
      "AI-Powered Business Applications",
      "Predictive Analytics & Automation",
      "Conversational AI & Chatbots",
      "Copilot in Dynamics 365 & Power Platform",
      "Data Intelligence & Real-Time Insights",
    ],
  },

  {
    id: 2,
    title: "BUSINESS PROCESS",
    short: "Business Process",
    image: process,
    points: [
      "Workflow Automation",
      "Optimization",
      "Performance Analytics",
      "Process Mapping",
      "Standardization",
    ],
  },

  {
    id: 3,
    title: "AI BASED DATA ENGINEERING",
    short: "AI Based Data Engineering",
    image: data,
    points: [
      "Data Warehousing",
      "ETL Development",
      "Data Integration & Analytics",
      "Data Lake",
      "Data Governance",
    ],
  },

  {
    id: 4,
    title: "POWER PLATFORM",
    short: "Power Platform",
    image: power,
    points: ["Power Apps", "Power Pages", "Power BI", "Power Automate"],
  },
];

export default servicesData;
