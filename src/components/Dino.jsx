import React from 'react';

const Dino = ({ yPos }) => {
  return (
    <div 
      className="dino" 
      style={{ bottom: `${yPos}px` }} 
    />
  );
};

export default Dino;