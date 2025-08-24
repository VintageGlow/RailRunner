import { useGameState } from "../lib/stores/useGameState";
import { useAudio } from "../lib/stores/useAudio";

export default function Menu() {
  const { start } = useGameState();
  const { toggleMute, isMuted } = useAudio();

  const handleStartGame = () => {
    start();
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(45deg, #1e3c72, #2a5298)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textAlign: 'center'
    }}>
      <div style={{
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: '60px 40px',
        borderRadius: '20px',
        maxWidth: '500px'
      }}>
        <h1 style={{
          fontSize: '48px',
          marginBottom: '20px',
          textShadow: '3px 3px 6px rgba(0,0,0,0.8)'
        }}>
          2D Runner
        </h1>
        
        <p style={{
          fontSize: '18px',
          marginBottom: '40px',
          color: '#ccc',
          lineHeight: '1.5'
        }}>
          Run as far as you can! Avoid obstacles and collect points.
        </p>

        <button
          onClick={handleStartGame}
          style={{
            fontSize: '24px',
            padding: '15px 30px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            marginBottom: '20px',
            transition: 'all 0.2s',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#45a049';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = '#4CAF50';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Start Game
        </button>

        <div style={{ marginTop: '20px' }}>
          <button
            onClick={toggleMute}
            style={{
              fontSize: '16px',
              padding: '10px 20px',
              backgroundColor: isMuted ? '#ff4444' : '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
          >
            Sound: {isMuted ? 'OFF' : 'ON'}
          </button>
        </div>

        <div style={{
          marginTop: '30px',
          fontSize: '14px',
          color: '#aaa'
        }}>
          <p>Controls:</p>
          <p>A/D or ←/→ - Move left/right</p>
          <p>W/↑ or Space - Jump</p>
        </div>
      </div>
    </div>
  );
}
