import { Player, Obstacle, GameObject } from "./types";

export interface GameCallbacks {
  onScoreUpdate: (points: number) => void;
  onGameOver: () => void;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private callbacks: GameCallbacks;
  
  private player: Player;
  private obstacles: Obstacle[] = [];
  private gameSpeed = 5;
  private lastTime = 0;
  private spawnTimer = 0;
  private spawnInterval = 1500; // milliseconds
  private scoreTimer = 0;
  
  // Input handling
  private keys: Set<string> = new Set();

  constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, callbacks: GameCallbacks) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.callbacks = callbacks;
    
    // Initialize player
    this.player = {
      x: 100,
      y: canvas.height - 150,
      width: 40,
      height: 60,
      velocityY: 0,
      isJumping: false,
      lane: 1, // 0 = left, 1 = center, 2 = right
      targetX: canvas.width / 2 - 20
    };

    this.setupInputHandlers();
    console.log("Game engine initialized");
  }

  private setupInputHandlers() {
    const handleKeyDown = (event: KeyboardEvent) => {
      this.keys.add(event.key.toLowerCase());
      
      // Jump handling
      if ((event.key === ' ' || event.key === 'w' || event.key === 'ArrowUp') && !this.player.isJumping) {
        this.jump();
      }
      
      // Movement handling
      if (event.key === 'a' || event.key === 'ArrowLeft') {
        this.moveLeft();
      }
      if (event.key === 'd' || event.key === 'ArrowRight') {
        this.moveRight();
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      this.keys.delete(event.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Store cleanup function
    this.cleanup = () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }

  private cleanup?: () => void;

  private jump() {
    if (!this.player.isJumping) {
      this.player.velocityY = -15;
      this.player.isJumping = true;
      console.log("Player jumped");
    }
  }

  private moveLeft() {
    if (this.player.lane > 0) {
      this.player.lane--;
      this.updatePlayerTargetX();
      console.log(`Player moved to lane ${this.player.lane}`);
    }
  }

  private moveRight() {
    if (this.player.lane < 2) {
      this.player.lane++;
      this.updatePlayerTargetX();
      console.log(`Player moved to lane ${this.player.lane}`);
    }
  }

  private updatePlayerTargetX() {
    const laneWidth = this.canvas.width / 3;
    this.player.targetX = this.player.lane * laneWidth + laneWidth / 2 - this.player.width / 2;
  }

  update(timestamp: number) {
    if (this.lastTime === 0) {
      this.lastTime = timestamp;
      return;
    }

    const deltaTime = timestamp - this.lastTime;
    this.lastTime = timestamp;

    this.updatePlayer(deltaTime);
    this.updateObstacles(deltaTime);
    this.spawnObstacles(deltaTime);
    this.checkCollisions();
    this.updateScore(deltaTime);
  }

  private updatePlayer(deltaTime: number) {
    // Horizontal movement (smooth lane switching)
    const moveSpeed = 8;
    if (Math.abs(this.player.x - this.player.targetX) > 2) {
      if (this.player.x < this.player.targetX) {
        this.player.x = Math.min(this.player.x + moveSpeed, this.player.targetX);
      } else {
        this.player.x = Math.max(this.player.x - moveSpeed, this.player.targetX);
      }
    }

    // Vertical movement (jumping/gravity)
    if (this.player.isJumping) {
      this.player.y += this.player.velocityY;
      this.player.velocityY += 0.8; // gravity

      // Ground collision
      const groundY = this.canvas.height - 150;
      if (this.player.y >= groundY) {
        this.player.y = groundY;
        this.player.velocityY = 0;
        this.player.isJumping = false;
      }
    }
  }

  private updateObstacles(deltaTime: number) {
    this.obstacles = this.obstacles.filter(obstacle => {
      obstacle.x -= this.gameSpeed;
      return obstacle.x + obstacle.width > 0;
    });
  }

  private spawnObstacles(deltaTime: number) {
    this.spawnTimer += deltaTime;
    
    if (this.spawnTimer >= this.spawnInterval) {
      this.spawnTimer = 0;
      
      // Randomly choose a lane for the obstacle
      const lane = Math.floor(Math.random() * 3);
      const laneWidth = this.canvas.width / 3;
      const obstacleX = this.canvas.width;
      const obstacleY = this.canvas.height - 150;
      
      const obstacle: Obstacle = {
        x: obstacleX,
        y: obstacleY - 80, // Make obstacles taller
        width: 60,
        height: 80,
        lane: lane,
        type: 'barrier'
      };
      
      this.obstacles.push(obstacle);
      console.log(`Spawned obstacle in lane ${lane}`);
      
      // Increase difficulty over time
      if (this.spawnInterval > 800) {
        this.spawnInterval -= 10;
      }
      if (this.gameSpeed < 8) {
        this.gameSpeed += 0.1;
      }
    }
  }

  private checkCollisions() {
    for (const obstacle of this.obstacles) {
      if (this.isColliding(this.player, obstacle)) {
        console.log("Collision detected! Game over.");
        this.callbacks.onGameOver();
        return;
      }
    }
  }

  private isColliding(obj1: GameObject, obj2: GameObject): boolean {
    return (
      obj1.x < obj2.x + obj2.width &&
      obj1.x + obj1.width > obj2.x &&
      obj1.y < obj2.y + obj2.height &&
      obj1.y + obj1.height > obj2.y
    );
  }

  private updateScore(deltaTime: number) {
    this.scoreTimer += deltaTime;
    
    if (this.scoreTimer >= 100) { // Update score every 100ms
      this.scoreTimer = 0;
      this.callbacks.onScoreUpdate(1);
    }
  }

  render() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw background
    this.drawBackground();
    
    // Draw ground
    this.drawGround();
    
    // Draw lane dividers
    this.drawLanes();
    
    // Draw player
    this.drawPlayer();
    
    // Draw obstacles
    this.obstacles.forEach(obstacle => this.drawObstacle(obstacle));
  }

  private drawBackground() {
    // Sky gradient
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#98D8E8');
    
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawGround() {
    // Ground
    this.ctx.fillStyle = '#4A4A4A';
    this.ctx.fillRect(0, this.canvas.height - 150, this.canvas.width, 150);
    
    // Ground pattern
    this.ctx.fillStyle = '#3A3A3A';
    for (let i = 0; i < this.canvas.width; i += 60) {
      for (let j = this.canvas.height - 150; j < this.canvas.height; j += 30) {
        if ((Math.floor(i / 60) + Math.floor(j / 30)) % 2 === 0) {
          this.ctx.fillRect(i, j, 60, 30);
        }
      }
    }
  }

  private drawLanes() {
    // Lane dividers
    this.ctx.strokeStyle = '#FFFF00';
    this.ctx.lineWidth = 3;
    this.ctx.setLineDash([20, 20]);
    
    const laneWidth = this.canvas.width / 3;
    for (let i = 1; i < 3; i++) {
      const x = i * laneWidth;
      this.ctx.beginPath();
      this.ctx.moveTo(x, this.canvas.height - 150);
      this.ctx.lineTo(x, this.canvas.height - 50);
      this.ctx.stroke();
    }
    
    this.ctx.setLineDash([]);
  }

  private drawPlayer() {
    // Player shadow
    this.ctx.fillStyle = 'rgba(0,0,0,0.3)';
    this.ctx.fillRect(this.player.x + 5, this.canvas.height - 155, this.player.width, 10);
    
    // Player body
    this.ctx.fillStyle = '#FF6B6B';
    this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
    
    // Player head
    this.ctx.fillStyle = '#FFE66D';
    this.ctx.beginPath();
    this.ctx.arc(this.player.x + this.player.width / 2, this.player.y + 15, 12, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Player eyes
    this.ctx.fillStyle = '#000';
    this.ctx.beginPath();
    this.ctx.arc(this.player.x + this.player.width / 2 - 4, this.player.y + 12, 2, 0, Math.PI * 2);
    this.ctx.arc(this.player.x + this.player.width / 2 + 4, this.player.y + 12, 2, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawObstacle(obstacle: Obstacle) {
    // Obstacle shadow
    this.ctx.fillStyle = 'rgba(0,0,0,0.3)';
    this.ctx.fillRect(obstacle.x + 5, this.canvas.height - 155, obstacle.width, 10);
    
    // Obstacle body
    this.ctx.fillStyle = '#8B4513';
    this.ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    
    // Obstacle details
    this.ctx.fillStyle = '#A0522D';
    this.ctx.fillRect(obstacle.x + 5, obstacle.y + 5, obstacle.width - 10, obstacle.height - 10);
    
    // Warning stripes
    this.ctx.fillStyle = '#FFD700';
    for (let i = 0; i < obstacle.height; i += 20) {
      this.ctx.fillRect(obstacle.x, obstacle.y + i, obstacle.width, 5);
    }
  }

  reset() {
    console.log("Resetting game engine");
    
    // Reset player
    this.player.x = 100;
    this.player.y = this.canvas.height - 150;
    this.player.velocityY = 0;
    this.player.isJumping = false;
    this.player.lane = 1;
    this.updatePlayerTargetX();
    
    // Clear obstacles
    this.obstacles = [];
    
    // Reset game state
    this.gameSpeed = 5;
    this.spawnTimer = 0;
    this.spawnInterval = 1500;
    this.scoreTimer = 0;
    this.lastTime = 0;
  }

  destroy() {
    if (this.cleanup) {
      this.cleanup();
    }
  }
}
