import { GamePhase } from "../lib/stores/useGameState";

interface GameUIProps {
  score: number;
  gamePhase: GamePhase;
  onRestart: () => void;
}

export default function GameUI({ score, gamePhase, onRestart }: GameUIProps) {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      zIndex: 10
    }}>
      {/* Score Display */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        fontSize: '24px',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: '10px 20px',
        borderRadius: '8px'
      }}>
        Score: {score}
      </div>

      {/* Controls Instructions */}
      {gamePhase === 'playing' && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          color: 'white',
          fontSize: '16px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '10px 15px',
          borderRadius: '8px'
        }}>
          Use A/D or ←/→ to move, W/↑ or Space to jump
        </div>
      )}

      {/* Game Over Screen */}
      {gamePhase === 'gameOver' && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'rgba(0,0,0,0.9)',
          color: 'white',
          padding: '40px',
          borderRadius: '15px',
          textAlign: 'center',
          pointerEvents: 'all'
        }}>
          <h2 style={{ fontSize: '36px', marginBottom: '20px', color: '#ff4444' }}>
            Game Over!
          </h2>
          <p style={{ fontSize: '24px', marginBottom: '10px' }}>
            Final Score: {score}
          </p>
          <p style={{ fontSize: '16px', marginBottom: '30px', color: '#ccc' }}>
            Press Space or Enter to restart
          </p>
          <button
            onClick={onRestart}
            style={{
              fontSize: '18px',
              padding: '12px 24px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4CAF50'}
          >
            Restart Game
          </button>
        </div>
      )}
    </div>
  );
}
