import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ cartCount = 0, token = null, onLogout = () => {} }) {
  const userStr = localStorage.getItem('user');
  let isAdmin = false;
  try {
    const user = userStr ? JSON.parse(userStr) : null;
    isAdmin = user && user.role === 'admin';
  } catch (e) { isAdmin = false; }

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">PizzaExpress</Link>
      </div>
      <div className="nav-right">
        <Link to="/menu" className="nav-link">Menu</Link>
        <Link to="/checkout" className="nav-link">Checkout ({cartCount})</Link>
        {isAdmin && <Link to="/admin" className="nav-link">Admin</Link>}
        {!token ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        ) : (
          <button onClick={onLogout} style={{marginLeft:8}}>Logout</button>
        )}
      </div>
    </nav>
  );
}
