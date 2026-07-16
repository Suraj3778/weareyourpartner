import "./Header.css";

function MegaMenu() {
  return (
    <div className="mega-menu">

      {/* Left Panel */}
      <div className="mega-left">

        <img
          src="/images/solution.jpg"
          alt="Solutions"
        />

        <h2>Tailored Solutions</h2>

        <p>
          Let's Make Ideas Happen. Your journey to digital
          transformation starts here.
        </p>

        <button className="explore-btn">
          Explore →
        </button>

      </div>

      {/* Middle Column */}
      <div className="mega-column">

        <h4>Business Solutions</h4>

        <a href="#">
          Sales Transformation
          <span>→</span>
        </a>

        <a href="#">
          Finance Optimization
          <span>→</span>
        </a>

        <a href="#">
          Supply Chain
          <span>→</span>
        </a>

        <a href="#">
          Customer Service
          <span>→</span>
        </a>

        <a href="#">
          AI Use Cases
          <span>→</span>
        </a>

      </div>

      {/* Right Column */}
      <div className="mega-column">

        <h4>Products</h4>

        <a href="#">
          Customer Insights
        </a>

        <a href="#">
          Marketing
        </a>

        <a href="#">
          Sales
        </a>

        <a href="#">
          Project Operations
        </a>

        <a href="#">
          Customer Portal
        </a>

      </div>

    </div>
  );
}

export default MegaMenu;