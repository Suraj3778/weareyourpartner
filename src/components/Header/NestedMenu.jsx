import { useState } from "react";
import "./Header.css";

function NestedMenu({ title, links }) {
  const [active, setActive] = useState(0);

  return (
    <div className="nested-menu">

      {/* Left List */}
      <div className="nested-left">
        <h3>{title}</h3>

        {links.map((item, index) => (
          <button
            key={index}
            className={active === index ? "nested-item active" : "nested-item"}
            onMouseEnter={() => setActive(index)}
          >
            <span>{item.title}</span>

            {item.children && <span>›</span>}
          </button>
        ))}
      </div>

      {/* Right Flyout */}
      <div className="nested-right">

        {links[active]?.children ? (
          <>
            <h3>{links[active].title}</h3>

            {links[active].children.map((child, i) => (
              <a href="/" key={i}>
                {child}
              </a>
            ))}
          </>
        ) : (
          <div className="empty-panel">
            <p>Select a menu item</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default NestedMenu;