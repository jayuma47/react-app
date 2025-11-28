import React from "react";
import "./Footer.css";

import logo from "../assets/tmdb.svg"

const Footer = () => {
  return (
    <footer>
      <div>
        <p><b>Made by John Edimar Yu</b></p>
      </div>
          <div>
            <a href="https://www.themoviedb.org/?language=en-CA" target="_blank">
              <img src={logo} />
            </a>
          </div>
    </footer>
  );
};

export default Footer;
