import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Liked from './pages/Liked';
import Playlists from './pages/Playlists';
import Profile from './pages/Profile';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    if (activePage === 'home') return <Home />;
    if (activePage === 'liked') return <Liked />;
    if (activePage === 'playlists') return <Playlists />;
    if (activePage === 'profile') return <Profile />;
  };

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        {renderPage()}
      </main>
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}

export default App;