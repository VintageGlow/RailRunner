import { useEffect, useRef, useCallback } from "react";
import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";
import { GameEngine } from "../lib/gameEngine";

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameEngineRef = useRef<GameEngine | null>(null);
  const animationFrameRef = useRef<number>();
  
  const { gamePhase, incrementScore, end } = useGameState();
  const { playHit } = useAudio();

  // Initialize game engine
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize game engine
    gameEngineRef.current = new GameEngine(canvas, ctx, {
      onScoreUpdate: incrementScore,
      onGameOver: () => {
        playHit();
        end();
      }
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [incrementScore, end, playHit]);

  // Game loop
  const gameLoop = useCallback((timestamp: number) => {
    if (!gameEngineRef.current) return;

    if (gamePhase === 'playing') {
      gameEngineRef.current.update(timestamp);
      gameEngineRef.current.render();
    }

    animationFrameRef.current = requestAnimationFrame(gameLoop);
  }, [gamePhase]);

  // Start/stop game loop based on game phase
  useEffect(() => {
    if (gamePhase === 'playing') {
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gamePhase, gameLoop]);

  // Reset game when restarting
  useEffect(() => {
    if (gamePhase === 'playing' && gameEngineRef.current) {
      gameEngineRef.current.reset();
    }
  }, [gamePhase]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        backgroundColor: '#87CEEB', // Sky blue background
      }}
    />
  );
}
