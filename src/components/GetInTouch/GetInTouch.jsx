import { useState, useEffect, useRef } from "react";
import { FaRegCommentDots } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import "./GetInTouch.css";

function GetInTouch() {
  const [open, setOpen] = useState(false);

  const drawerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        open &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target) &&
        !e.target.closest(".touch-tab")
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const toggleDrawer = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div className="drawer-overlay" onClick={() => setOpen(false)} />
      )}

      {/* Fixed Tab */}
      <div
        className={`touch-tab ${open ? "active" : ""}`}
        onClick={toggleDrawer}
      >
        <FaRegCommentDots className="touch-icon" />
        <span>Get In Touch</span>
      </div>

      {/* Drawer */}
      <div ref={drawerRef} className={`contact-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>Get In Touch</h2>

          <button type="button" onClick={() => setOpen(false)}>
            <IoClose />
          </button>
        </div>

        <form>
          <div className="row">
            <div className="input-group">
              <label>Name *</label>
              <input type="text" placeholder="Enter your name" />
            </div>

            <div className="input-group">
              <label>Email *</label>
              <input type="email" placeholder="Enter your email" />
            </div>
          </div>

          <div className="input-group">
            <label>Message *</label>
            <textarea rows="7" placeholder="Enter your message" />
          </div>

          <button type="submit" className="submit-btn">
            Get In Touch
          </button>
        </form>
      </div>
    </>
  );
}

export default GetInTouch;
