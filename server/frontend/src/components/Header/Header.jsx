import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { api } from '../../api.js';

export default function Header({ username, onSession }) {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  async function handleLogout() {
    try {
      await api('logout', { data: {} });
      onSession(null);
      navigate('/dealers');
    } catch (error) {
      setError(error.message);
    }
  }
  return (
    <header className="site-header">
      <nav className="shell navigation" aria-label="Main">
        <Link className="brand" to="/">Cars Dealership</Link>
        <div className="nav-links">
          <NavLink to="/dealers">Dealers</NavLink>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </div>
        <div className="account">
          {username ? <>
            <span>{username}</span>
            <button type="button" className="button ghost" onClick={handleLogout}>Log out</button>
          </> : <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink className="button ghost" to="/register">Sign up</NavLink>
          </>}
        </div>
      </nav>
      {error && <p className="shell error" role="alert">{error}</p>}
    </header>
  );
}
