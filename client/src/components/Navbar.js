import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="main-nav">
      <div>
        <Link to={isLoggedIn ? "/home" : "/"}>Home</Link>
        {isLoggedIn && <Link to="/home">Snippets</Link>}
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div>
        {isLoggedIn ? (
          <>
            <Link to="/profile">Profile</Link>
            <a href="#!" onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</a>
          </>
        ) : (
          <>
            <Link to="/">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;