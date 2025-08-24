export interface GameObject {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Player extends GameObject {
  velocityY: number;
  isJumping: boolean;
  lane: number; // 0, 1, or 2 for left, center, right lanes
  targetX: number; // Target x position for smooth lane switching
}

export interface Obstacle extends GameObject {
  lane: number;
  type: 'barrier' | 'gap';
}

export interface GameState {
  score: number;
  gameSpeed: number;
  isPlaying: boolean;
  isGameOver: boolean;
}
