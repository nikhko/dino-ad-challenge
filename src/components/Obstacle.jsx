import React from 'react';

const Obstacle = ({ xPos, type }) => {
  return (
    <div 
      className={`obstacle ${type.className}`} 
      style={{ 
        left: `${xPos}px`,
        bottom: `${type.ySpawn}px` 
      }} 
    />
  );
};

export default Obstacle;