import "./Header.css";
import NestedMenu from "./NestedMenu";

function DropdownMenu({ menu }) {
  if (!menu) return null;

  return (
    <div className="dropdown-wrapper">

      {/* Left Banner */}
      <div className="dropdown-banner">
        <img
          src={menu.image}
          alt={menu.heading}
          className="banner-image"
        />

        <h2>{menu.heading}</h2>

        <p>{menu.description}</p>

        <button className="banner-btn">
          Learn More →
        </button>
      </div>

      {/* Middle Nested Menu */}
      <div className="dropdown-content">
        <NestedMenu
          title={menu.columns[0].title}
          links={menu.columns[0].links}
        />
      </div>

      {/* Right Column */}
      <div className="dropdown-links">

        <h3>{menu.columns[1]?.title}</h3>

        {menu.columns[1]?.links.map((item, index) => (
          <a href="/" key={index}>
            {item.title}
          </a>
        ))}

      </div>

    </div>
  );
}

export default DropdownMenu;