import React from 'react';

const AdOverlay = ({ onRevive, score }) => {
  const handleAdClick = () => {
    // This is where you'll eventually trigger the real Ad SDK
    alert("Showing Rewarded Ad... Please wait.");
    
    // Simulate a 2-second ad
    setTimeout(() => {
      onRevive();
    }, 2000);
  };

  return (
    <div className="overlay">
      <div className="modal-content">
        <h2 className="game-over-title">GAME OVER</h2>
        <p style={{ fontSize: '1.2rem', color: '#555', margin: '10px 0' }}>
          Final Score: {score}
        </p>
        
        <button className="revive-btn" onClick={handleAdClick}>
          Watch Ad to Revive (+1 Life)
        </button>
        
        <button 
          className="restart-btn"
          onClick={() => window.location.reload()}
        >
          Restart From Zero
        </button>
      </div>
    </div>
  );
};

export default AdOverlay;