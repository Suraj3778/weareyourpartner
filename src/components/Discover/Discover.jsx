import "./Discover.css";
import bg from "../../assets/images/discover-bg.jpg";
import logo from "../../assets/images/logo-icon.png";

function Discover() {
  return (
    <section className="discover" style={{ backgroundImage: `url(${bg})` }}>
      <div className="discover-overlay"></div>

      <div className="discover-container">
        <div className="discover-content">
          <h1>Discover DynaTech</h1>

          <h3>Microsoft Dynamics 365 Partner</h3>

          <p>
            Explore the power of DynaTech's technology solutions that can help
            scale your business to new heights – let us get started with a quick
            consultation!
          </p>

          <button>Get Started</button>
        </div>

        <img src={logo} alt="" className="discover-logo" />
      </div>
    </section>
  );
}

export default Discover;
