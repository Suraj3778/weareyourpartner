import { useState, useEffect } from "react";

import logoWhite from "../../assets/images/logo-white.png";
import logoDark from "../../assets/images/logo-dark.png";

import { IoSearchOutline, IoMenu, IoClose } from "react-icons/io5";

import AISolutionsMegaMenu from "./AISolutionsMegaMenu";
import ServicesMegaMenu from "./ServicesMegaMenu";
import IndustriesMegaMenu from "./IndustriesMegaMenu";
import D365MegaMenu from "./D365MegaMenu";
import InsightsMegaMenu from "./InsightsMegaMenu";
import AboutMegaMenu from "./AboutMegaMenu";

import "./MegaMenuResponsive.css";
import "./Header.css";

function Header() {
  const [megaMenu, setMegaMenu] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar">
        {/* Logo */}
        <div className="logo">
          <img
            src={scrolled ? logoDark : logoWhite}
            alt="Logo"
            className="logo-img"
          />
        </div>

        {/* ================= Desktop Navigation ================= */}

        <nav className="nav">
          {/* AI Solutions */}
          <div
            className={`nav-item ${megaMenu === "ai" ? "active" : ""}`}
            onMouseEnter={() => setMegaMenu("ai")}
            onMouseLeave={() => setMegaMenu("")}
          >
            <button className="nav-link">
              AI Solutions <span>▼</span>
            </button>

            {megaMenu === "ai" && <AISolutionsMegaMenu />}
          </div>

          {/* Services */}
          <div
            className={`nav-item ${megaMenu === "services" ? "active" : ""}`}
            onMouseEnter={() => setMegaMenu("services")}
            onMouseLeave={() => setMegaMenu("")}
          >
            <button className="nav-link">
              Services <span>▼</span>
            </button>

            {megaMenu === "services" && <ServicesMegaMenu />}
          </div>

          {/* Industries */}
          <div
            className={`nav-item ${megaMenu === "industries" ? "active" : ""}`}
            onMouseEnter={() => setMegaMenu("industries")}
            onMouseLeave={() => setMegaMenu("")}
          >
            <button className="nav-link">
              Industries <span>▼</span>
            </button>

            {megaMenu === "industries" && <IndustriesMegaMenu />}
          </div>

          {/* D365 */}
          <div
            className={`nav-item ${megaMenu === "d365" ? "active" : ""}`}
            onMouseEnter={() => setMegaMenu("d365")}
            onMouseLeave={() => setMegaMenu("")}
          >
            <button className="nav-link">
              D365 Accelerators <span>▼</span>
            </button>

            {megaMenu === "d365" && <D365MegaMenu />}
          </div>

          {/* Insights */}
          <div
            className={`nav-item ${megaMenu === "insights" ? "active" : ""}`}
            onMouseEnter={() => setMegaMenu("insights")}
            onMouseLeave={() => setMegaMenu("")}
          >
            <button className="nav-link">
              Insights <span>▼</span>
            </button>

            {megaMenu === "insights" && <InsightsMegaMenu />}
          </div>

          {/* About */}
          <div
            className={`nav-item ${megaMenu === "about" ? "active" : ""}`}
            onMouseEnter={() => setMegaMenu("about")}
            onMouseLeave={() => setMegaMenu("")}
          >
            <button className="nav-link">
              About <span>▼</span>
            </button>

            {megaMenu === "about" && <AboutMegaMenu />}
          </div>
        </nav>

        {/* ================= Desktop Right ================= */}

        <div className="actions">
          <button className="contact-btn">Contact Us</button>

          <button className="search-btn">
            <IoSearchOutline />
          </button>
        </div>

        {/* ================= Mobile Toggle ================= */}

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <IoClose /> : <IoMenu />}
        </button>
      </div>

      {/* ================= Mobile Menu ================= */}

      <div className={`mobile-nav ${mobileMenu ? "show" : ""}`}>
        <button onClick={closeMobileMenu}>AI Solutions</button>

        <button onClick={closeMobileMenu}>Services</button>

        <button onClick={closeMobileMenu}>Industries</button>

        <button onClick={closeMobileMenu}>D365 Accelerators</button>

        <button onClick={closeMobileMenu}>Insights</button>

        <button onClick={closeMobileMenu}>About</button>

        <button className="mobile-contact" onClick={closeMobileMenu}>
          Contact Us
        </button>
      </div>
    </header>
  );
}

export default Header;
