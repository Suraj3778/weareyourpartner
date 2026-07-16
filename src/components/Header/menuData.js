const menuData = [
  {
    id: "ai",
    title: "AI Solutions",
    image: "/images/solution.jpg",
    heading: "Tailored Solutions",
    description:
      "Let's Make Ideas Happen. Your journey to digital transformation starts here.",

    columns: [
      {
        title: "Business Solutions",
        links: [
          {
            title: "Sales Transformation",
            children: [
              "Customer Insights",
              "Marketing",
              "Sales",
              "Customer Portal",
            ],
          },
          {
            title: "Finance Optimization",
            children: [
              "Finance",
              "Budgeting",
              "Accounting",
            ],
          },
          {
            title: "Supply Chain Modernization",
            children: [
              "Inventory",
              "Warehouse",
              "Procurement",
            ],
          },
          {
            title: "Customer Service",
            children: [
              "Support",
              "CRM",
              "Knowledge Base",
            ],
          },
          {
            title: "AI Use Cases",
            children: [
              "Copilot",
              "Automation",
              "Predictive AI",
            ],
          },
        ],
      },

      {
        title: "Platforms",
        links: [
          { title: "Dynamics 365" },
          { title: "Microsoft Azure" },
          { title: "Power Platform" },
          { title: "Microsoft Fabric" },
          { title: "Business Central" },
        ],
      },
    ],
  },

  {
    id: "services",
    title: "Services",
    image: "/images/services.jpg",
    heading: "Professional Services",
    description:
      "Helping organizations modernize and grow with expert consulting.",

    columns: [
      {
        title: "Services",
        links: [
          { title: "Consulting" },
          { title: "Implementation" },
          { title: "Migration" },
          { title: "Support" },
          { title: "Training" },
        ],
      },
    ],
  },

  {
    id: "industries",
    title: "Industries",
    image: "/images/industry.jpg",
    heading: "Industry Expertise",
    description:
      "Industry-specific digital transformation solutions.",

    columns: [
      {
        title: "Industries",
        links: [
          { title: "Manufacturing" },
          { title: "Retail" },
          { title: "Healthcare" },
          { title: "Education" },
          { title: "Finance" },
        ],
      },
    ],
  },
];

export default menuData;