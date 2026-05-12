import React, { useState } from 'react';

const moods = ['Happy 😊', 'Sad 😢', 'Chill 😎', 'Energetic ⚡', 'Romantic 💕', 'Focused 🎯'];
const languages = ['Hindi', 'English', 'Punjabi', 'Any'];


function Home() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('Any');
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div className="page">
      <h2>Good evening 👋</h2>
      <p className="subtitle">How are you feeling today?</p>

      <div className="section">
        <p className="section-label">Select your mood</p>
        <div className="mood-grid">
          {moods.map((mood) => (
            <button
              key={mood}
              className={`mood-btn ${selectedMood === mood ? 'active' : ''}`}
              onClick={() => setSelectedMood(mood)}
            >
              {mood}
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <p className="section-label">Language</p>
        <div className="language-row">
          {languages.map((lang) => (
            <button
              key={lang}
              className={`lang-btn ${selectedLanguage === lang ? 'active' : ''}`}
              onClick={() => setSelectedLanguage(lang)}
            >
              {lang}
            </button>
          ))}
        </div>

      </div>

      <button className="find-btn"
        onClick={() => {
          if (!selectedMood) {
            alert('Pehle mood select karo! 😊');
            return;
          }
          setIsLoading(true);
          setTimeout(() => {
            setIsLoading(false);
          }, 2000);
        }}
      >{isLoading ? 'Searching... 🎵' : 'Find Songs 🎵'}</button>
    </div>
  );
}

export default Home;