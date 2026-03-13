import React from 'react';
import GameContainer from './components/GameContainer';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1 style={{ fontFamily: 'Arial', color: '#333' }}>Dino Ad-Runner</h1>
      <GameContainer />
      <p style={{ color: '#777' }}>Press <b>Space</b> to Jump and Revive!</p>
    </div>
  );
}

export default App;