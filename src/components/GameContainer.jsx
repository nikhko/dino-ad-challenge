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
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem('dinoHighScore')) || 0
  );
  const [gameSpeed, setGameSpeed] = useState(12);

  // Obstacle & Coin State
  const [obsX, setObsX] = useState(1100);
  const [currentObstacle, setCurrentObstacle] = useState(OBSTACLE_TYPES[0]);
  const [coinX, setCoinX] = useState(1500);
  const [coinY, setCoinY] = useState(80);
  const [showCoin, setShowCoin] = useState(true);

  // High Score Persistence
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('dinoHighScore', score.toString());
    }
  }, [score, highScore]);

  const jump = useCallback(() => {
    if (dinoY === 0 && !isGameOver) {
      setDinoY(160);
      // Gravity gets tighter as you score higher
      const jumpDuration = Math.max(380, 550 - (score / 10)); 
      setTimeout(() => setDinoY(0), jumpDuration);
    }
  }, [dinoY, isGameOver, score]);

  // Input Handling (Keyboard + Mobile Touch)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') jump();
    };

    const handleTouch = (e) => {
      // Don't jump if clicking a button (like Revive)
      if (e.target.tagName !== 'BUTTON') {
        if (e.cancelable) e.preventDefault();
        jump();
      }
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('touchstart', handleTouch, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('touchstart', handleTouch);
    };
  }, [jump]);

  useEffect(() => {
    if (isGameOver) return;

    const gameLoop = setInterval(() => {
      // Move Obstacle
      setObsX((x) => {
        if (x < -120) {
          setScore(s => {
            const newScore = s + 1;
            if (newScore % 10 === 0) setGameSpeed(v => Math.min(v + 1.2, 28));
            return newScore;
          });
          const nextIndex = Math.floor(Math.random() * OBSTACLE_TYPES.length);
          setCurrentObstacle(OBSTACLE_TYPES[nextIndex]);
          return 1100 + Math.floor(Math.random() * 300);
        }
        return x - gameSpeed;
      });

      // Move Coin
      setCoinX((x) => {
        if (x < -50) {
          setShowCoin(true);
          setCoinY(Math.random() > 0.5 ? 80 : 160);
          return 1500 + Math.random() * 1200;
        }
        return x - gameSpeed;
      });

      // Collision Math
      const dX = 80, dW = 45, dH = 55;
      
      // Obstacle hit
      if (dX < obsX + currentObstacle.width && dX + dW > obsX && 
          dinoY < currentObstacle.ySpawn + currentObstacle.height && dinoY + dH > currentObstacle.ySpawn) {
        setIsGameOver(true);
      }

      // Coin collect
      if (showCoin && dX < coinX + 35 && dX + dW > coinX && 
          dinoY < coinY + 35 && dinoY + dH > coinY) {
        setScore(s => s + 50);
        setShowCoin(false);
      }
    }, 20);

    return () => clearInterval(gameLoop);
  }, [obsX, coinX, dinoY, isGameOver, gameSpeed, currentObstacle, showCoin, score]);

  return (
    <div className="game-world">
      <div className="score-container">
        <span style={{ fontSize: '1rem', opacity: 0.5, marginRight: '10px' }}>HI {highScore}</span>
        {score}
      </div>
      
      <Dino yPos={dinoY} />
      <Obstacle xPos={obsX} type={currentObstacle} />
      
      {showCoin && (
        <div className="coin" style={{ left: `${coinX}px`, bottom: `${coinY}px` }} />
      )}
      
      {isGameOver && (
        <AdOverlay 
          score={score} 
          highScore={highScore}
          onRevive={() => {
            setIsGameOver(false);
            setObsX(1100);
            setCoinX(1800);
            setGameSpeed(v => Math.max(v - 2, 12));
          }} 
        />
      )}
    </div>
  );
};

export default GameContainer;