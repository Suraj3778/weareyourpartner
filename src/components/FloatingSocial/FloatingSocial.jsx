import {
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

import "./FloatingSocial.css";

function FloatingSocial() {
  return (
    <div className="social-fixed">
      <a href="#">
        <FaLinkedinIn />
      </a>

      <a href="#">
        <FaXTwitter />
      </a>

      <a href="#">
        <FaInstagram />
      </a>

      <a href="#">
        <FaYoutube />
      </a>
    </div>
  );
}

export default FloatingSocial;
