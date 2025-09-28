export class PipeManager {
  constructor(canvasWidth, canvasHeight, difficulty = 'medium') {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.pipes = [];
    this.gapSize = 169; // 130 * 1.3 = 169 (30% increase)
    this.lastSpawn = 0;
    this.lastGapY = null; // Track last gap position for smoother transitions
    
    // Difficulty-based settings
    this.difficultySettings = {
      easy: { pipeSpeed: 1.8, spawnInterval: 2500 },
      medium: { pipeSpeed: 2.8, spawnInterval: 2000 },
      hard: { pipeSpeed: 3.8, spawnInterval: 1500 }
    };
    
    this.setDifficulty(difficulty);
  }

  setDifficulty(difficulty) {
    const settings = this.difficultySettings[difficulty] || this.difficultySettings.medium;
    this.pipeSpeed = settings.pipeSpeed;
    this.spawnIntervalMs = settings.spawnInterval;
  }

  reset() {
    this.pipes = [];
    this.lastSpawn = 0;
    this.lastGapY = null;
  }

  update(deltaMs) {
    this.lastSpawn += deltaMs;
    if (this.lastSpawn >= this.spawnIntervalMs) {
      this.spawnPipePair();
      this.lastSpawn = 0;
    }

    for (const pipe of this.pipes) {
      pipe.x -= this.pipeSpeed;
    }

    // Remove off-screen pipes
    this.pipes = this.pipes.filter(p => p.x + p.width > 0);
  }

  spawnPipePair() {
    const width = 60;
    const minTop = 60;
    const maxBottom = this.canvasHeight - 60;
    
    // Calculate safe gap position with better distribution
    const availableHeight = maxBottom - minTop;
    const maxGapY = availableHeight - this.gapSize;
    
    let gapY;
    
    if (this.lastGapY === null) {
      // First pipe: use center position
      gapY = Math.floor((this.canvasHeight - this.gapSize) / 2);
    } else {
      // Subsequent pipes: create smooth transitions
      const centerY = this.canvasHeight / 2;
      const maxVariation = Math.min(80, (availableHeight - this.gapSize) / 3);
      
      // Generate gap with controlled variation from center
      const variation = (Math.random() - 0.5) * 2 * maxVariation;
      gapY = centerY + variation - this.gapSize / 2;
      
      // Ensure gap stays within bounds
      gapY = Math.max(minTop, Math.min(gapY, maxBottom - this.gapSize));
    }
    
    this.lastGapY = gapY;

    const topHeight = gapY;
    const bottomY = gapY + this.gapSize;
    const bottomHeight = this.canvasHeight - bottomY;

    // Final validation
    if (topHeight >= 40 && bottomHeight >= 40) {
      this.pipes.push({ x: this.canvasWidth, y: 0, width, height: topHeight, passed: false, isTop: true });
      this.pipes.push({ x: this.canvasWidth, y: bottomY, width, height: bottomHeight, passed: false, isTop: false });
    } else {
      // Fallback to safe generation
      this.spawnPipePairSafe();
    }
  }
  
  spawnPipePairSafe() {
    const width = 60;
    const minTop = 60;
    const maxBottom = this.canvasHeight - 60;
    
    // Use a more conservative approach for safe generation
    const centerY = this.canvasHeight / 2;
    const gapY = centerY - this.gapSize / 2;
    
    const topHeight = Math.max(60, gapY);
    const bottomY = gapY + this.gapSize;
    const bottomHeight = Math.max(60, this.canvasHeight - bottomY);

    this.pipes.push({ x: this.canvasWidth, y: 0, width, height: topHeight, passed: false, isTop: true });
    this.pipes.push({ x: this.canvasWidth, y: bottomY, width, height: bottomHeight, passed: false, isTop: false });
  }

  checkScore(birdBounds, onScore) {
    for (let i = 0; i < this.pipes.length; i += 2) {
      const pairX = this.pipes[i]?.x;
      const pairWidth = this.pipes[i]?.width;
      if (pairX == null) continue;
      const passed = pairX + pairWidth < birdBounds.x && !this.pipes[i].passed;
      if (passed) {
        this.pipes[i].passed = true;
        if (typeof onScore === 'function') onScore();
      }
    }
  }

  collides(birdBounds) {
    for (const p of this.pipes) {
      if (
        birdBounds.x < p.x + p.width &&
        birdBounds.x + birdBounds.width > p.x &&
        birdBounds.y < p.y + p.height &&
        birdBounds.y + birdBounds.height > p.y
      ) {
        return true;
      }
    }
    return false;
  }
}


