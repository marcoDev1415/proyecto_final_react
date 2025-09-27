import React from 'react';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';
import './NavBar.css';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          TechStore
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Inicio</Link>
          </li>
          <li className="navbar-item">
            <Link to="/category/electronics" className="navbar-link">Electrónicos</Link>
          </li>
          <li className="navbar-item">
            <Link to="/category/clothing" className="navbar-link">Ropa</Link>
          </li>
          <li className="navbar-item">
            <Link to="/category/books" className="navbar-link">Libros</Link>
          </li>
        </ul>

        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;

