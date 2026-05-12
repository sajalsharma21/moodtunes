import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        🎵 MoodTunes
      </div>
      <div className="navbar-icons">
        <span className="theme-toggle">🌙</span>
      </div>
    </nav>
  );
}

export default Navbar;