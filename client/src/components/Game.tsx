import { useEffect, useRef } from "react";
import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";
import GameCanvas from "./GameCanvas";
import GameUI from "./GameUI";

export default function Game() {
  const { gamePhase, score, start, restart } = useGameState();
  const { backgroundMusic, isMuted } = useAudio();
  const gameStarted = useRef(false);

  // Start background music when game begins
  useEffect(() => {
    if (gamePhase === 'playing' && !gameStarted.current) {
      gameStarted.current = true;
      start();
      
      if (backgroundMusic && !isMuted) {
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().catch(console.log);
      }
    }
  }, [gamePhase, start, backgroundMusic, isMuted]);

  // Stop music on game over
  useEffect(() => {
    if (gamePhase === 'gameOver' && backgroundMusic) {
      backgroundMusic.pause();
    }
  }, [gamePhase, backgroundMusic]);

  // Handle restart
  const handleRestart = () => {
    gameStarted.current = false;
    restart();
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (gamePhase === 'gameOver' && (event.key === ' ' || event.key === 'Enter')) {
        handleRestart();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gamePhase]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <GameCanvas />
      <GameUI 
        score={score}
        gamePhase={gamePhase}
        onRestart={handleRestart}
      />
    </div>
  );
}
