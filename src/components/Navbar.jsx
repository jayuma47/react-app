import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {

    return (

<ul>
  <li><Link to="/">Home</Link></li>
  <li><Link to="/popular">Popular</Link></li>
  <li><Link to="/topRated">Top Rated</Link></li>
  <li><Link to="/concession">Concession</Link></li>
</ul>

  );
};

export default Navbar;
