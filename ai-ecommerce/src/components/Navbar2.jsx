import React from "react";
import "./Navbar2.css";
import { Link } from "react-router-dom";

const Navbar2 = () => {
  return (
    <div className="collection-bar">
      <h1>Collection</h1>

      <ul>
        <li>
          <Link to="/mens">Mens</Link>
        </li>
        <li>
          <Link to="/womens">Womens</Link>
        </li>
        <li>
          <Link to="/kids">Kids</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar2;