import { useEffect } from "react";
import { useAudio } from "./lib/stores/useAudio";
import { useGameState } from "./lib/stores/useGameState";
import Game from "./components/Game";
import Menu from "./components/Menu";
import "@fontsource/inter";

function App() {
  const { gamePhase } = useGameState();
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();

  // Initialize audio on component mount
  useEffect(() => {
    const initAudio = () => {
      // Background music
      const bgMusic = new Audio("/sounds/background.mp3");
      bgMusic.loop = true;
      bgMusic.volume = 0.3;
      setBackgroundMusic(bgMusic);

      // Hit sound effect
      const hitSfx = new Audio("/sounds/hit.mp3");
      hitSfx.volume = 0.5;
      setHitSound(hitSfx);

      // Success sound effect
      const successSfx = new Audio("/sounds/success.mp3");
      successSfx.volume = 0.4;
      setSuccessSound(successSfx);
    };

    initAudio();
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      backgroundColor: '#1a1a1a'
    }}>
      {gamePhase === 'menu' && <Menu />}
      {(gamePhase === 'playing' || gamePhase === 'gameOver') && <Game />}
    </div>
  );
}

export default App;
