import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "menu" | "playing" | "gameOver";

interface GameState {
  gamePhase: GamePhase;
  score: number;
  
  // Actions
  start: () => void;
  restart: () => void;
  end: () => void;
  incrementScore: (points?: number) => void;
  resetScore: () => void;
}

export const useGameState = create<GameState>()(
  subscribeWithSelector((set) => ({
    gamePhase: "menu",
    score: 0,
    
    start: () => {
      console.log("Starting game...");
      set({ gamePhase: "playing" });
    },
    
    restart: () => {
      console.log("Restarting game...");
      set({ gamePhase: "playing", score: 0 });
    },
    
    end: () => {
      console.log("Game over!");
      set({ gamePhase: "gameOver" });
    },
    
    incrementScore: (points = 1) => {
      set((state) => ({ score: state.score + points }));
    },
    
    resetScore: () => {
      set({ score: 0 });
    }
  }))
);
