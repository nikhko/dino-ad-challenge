import React, { useState, useEffect, useCallback } from 'react';
import Dino from './Dino';
import Obstacle from './Obstacle';
import AdOverlay from './AdOverlay';

const OBSTACLE_TYPES = [
  { id: 'short', className: 'cactus-short', width: 40, height: 60, ySpawn: 0 },
  { id: 'tall', className: 'cactus-tall', width: 55, height: 90, ySpawn: 0 },
  { id: 'double', className: 'cactus-double', width: 75, height: 65, ySpawn: 0 },
  { id: 'triple', className: 'cactus-triple', width: 100, height: 75, ySpawn: 0 },
  { id: 'bird-low', className: 'birds', width: 75, height: 45, ySpawn: 70 },
];

const GameContainer = () => {
  const [dinoY, setDinoY] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameSpeed, setGameSpeed] = useState(12);

  // Obstacle State
  const [obsX, setObsX] = useState(1000);
  const [currentObstacle, setCurrentObstacle] = useState(OBSTACLE_TYPES[0]);

  // COIN STATE
  const [coinX, setCoinX] = useState(1500); // Coins start further back
  const [coinY, setCoinY] = useState(80);
  const [showCoin, setShowCoin] = useState(true);

  const jump = useCallback(() => {
    if (dinoY === 0 && !isGameOver) {
      setDinoY(160);
      const jumpDuration = Math.max(380, 550 - (score / 10)); 
      setTimeout(() => setDinoY(0), jumpDuration);
    }
  }, [dinoY, isGameOver, score]);

  useEffect(() => {
    const handleKey = (e) => (e.code === 'Space' || e.code === 'ArrowUp') && jump();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [jump]);

  useEffect(() => {
    if (isGameOver) return;

    const gameLoop = setInterval(() => {
      // 1. MOVE OBSTACLE
      setObsX((x) => {
        if (x < -120) {
          setScore(s => s + 1);
          if (score > 0 && score % 10 === 0) setGameSpeed(v => v + 1);
          const nextIndex = Math.floor(Math.random() * OBSTACLE_TYPES.length);
          setCurrentObstacle(OBSTACLE_TYPES[nextIndex]);
          return 1000;
        }
        return x - gameSpeed;
      });

      // 2. MOVE COIN
      setCoinX((x) => {
        if (x < -50) {
          setShowCoin(true); // Respawn coin
          setCoinY(Math.random() > 0.5 ? 80 : 150); // Random height
          return 1200 + Math.random() * 1000; // Random distance
        }
        return x - gameSpeed;
      });

      // COLLISION LOGIC
      const dX = 80, dW = 45, dH = 55;

      // Obstacle Collision (Game Over)
      if (dX < obsX + currentObstacle.width && dX + dW > obsX && 
          dinoY < currentObstacle.ySpawn + currentObstacle.height && dinoY + dH > currentObstacle.ySpawn) {
        setIsGameOver(true);
      }

      // Coin Collision (Reward)
      if (showCoin && dX < coinX + 35 && dX + dW > coinX && 
          dinoY < coinY + 35 && dinoY + dH > coinY) {
        setScore(s => s + 50);
        setShowCoin(false); // Coin disappears when collected
      }

    }, 20);

    return () => clearInterval(gameLoop);
  }, [obsX, coinX, dinoY, isGameOver, gameSpeed, currentObstacle, showCoin, score]);

  return (
    <div className="game-world">
      <div className="score-container">SCORE: {score}</div>
      
      <Dino yPos={dinoY} />
      <Obstacle xPos={obsX} type={currentObstacle} />
      
      {showCoin && (
        <div className="coin" style={{ left: `${coinX}px`, bottom: `${coinY}px` }} />
      )}
      
      {isGameOver && (
        <AdOverlay 
          score={score} 
          onRevive={() => {
            setIsGameOver(false);
            setObsX(1000);
            setCoinX(1500);
          }} 
        />
      )}
    </div>
  );
};

export default GameContainer;