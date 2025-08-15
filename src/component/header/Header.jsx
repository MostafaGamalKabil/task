import React from "react";
import "./Header.css";
import { FaSearch } from 'react-icons/fa'
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <header>
      <div className="container">
        <a>
          <img src="/img/logo.png" className="logo" />
        </a>

        <div className="searchBox_container">
          <form className="search-box">
            <input
              type="text"
              name="search"
              id="search"
              placeholder="What do you want to learn today?"
              autoComplete="off"
            />
            <button type="submit">
              <FaSearch />
            </button>
          </form>
        </div>

        <nav>
            <li><Link>Home</Link></li>
            <li><Link>Services</Link></li>
            <li><Link>Contact Us</Link></li>
            <li><Link>Sign in</Link></li>
          
        </nav>
        <button className="join">Join For Free</button>
      </div>
    </header>
  );
};

export default Header;
