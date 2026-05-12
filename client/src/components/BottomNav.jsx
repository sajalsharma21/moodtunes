import React from 'react';

function BottomNav({ activePage, setActivePage }) {
  return (
    <nav className="bottom-nav">
      <div 
        className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
        onClick={() => setActivePage('home')}
      >
        <span className="nav-icon">🏠</span>
        <span className="nav-label">Home</span>
      </div>
      <div 
        className={`nav-item ${activePage === 'liked' ? 'active' : ''}`}
        onClick={() => setActivePage('liked')}
      >
        <span className="nav-icon">❤️</span>
        <span className="nav-label">Liked</span>
      </div>
      <div 
        className={`nav-item ${activePage === 'playlists' ? 'active' :''}`}
        onClick={() => setActivePage('playlists')}
      >
        <span className="nav-icon">🎵</span>
        <span className="nav-label">Playlists</span>
      </div>
      <div 
        className={`nav-item ${activePage === 'profile' ? 'active' : ''}`}
        onClick={() => setActivePage('profile')}
      >
        <span className="nav-icon">👤</span>
        <span className="nav-label">Profile</span>
      </div>
    </nav>
  );
}

export default BottomNav;