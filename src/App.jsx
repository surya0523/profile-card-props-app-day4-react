// src/App.jsx
import React from 'react';
import Profile from './Profile';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-300">
      <Profile name="Surya" age={24} city="Chennai" />
    </div>
  );
}

export default App;
