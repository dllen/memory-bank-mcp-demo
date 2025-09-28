import { Bird } from './Bird.js';
import { PipeManager } from './PipeManager.js';
import { Renderer } from './Renderer.js';
import { Leaderboard } from './Leaderboard.js';

export class GameController {
  constructor(canvas, ctx, scoreEl, overlayEl) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.scoreEl = scoreEl;
    this.overlayEl = overlayEl;

    this.renderer = new Renderer(ctx);
    this.leaderboard = new Leaderboard();
    this.tickMs = 50;
    this.difficulty = 'medium';

    // Initialize score display without calling updateScore
    this.score = 0;
    this.scoreEl.textContent = this.score;
    
    this.resetState();
  }

  setDifficulty(difficulty) {
    this.difficulty = difficulty;
    if (this.pipes) {
      this.pipes.setDifficulty(difficulty);
    }
  }

  resetState() {
    const startX = Math.floor(this.canvas.width * 0.2);
    const startY = Math.floor(this.canvas.height * 0.5);
    this.bird = new Bird(startX, startY);
    this.pipes = new PipeManager(this.canvas.width, this.canvas.height, this.difficulty);
    this.score = 0;
    this.gameOver = false;
    this.accumulator = 0;
    this.lastTime = performance.now();
    this.scoreEl.textContent = this.score;
    this.hideOverlay();
  }

  start() {
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  restart() {
    this.resetState();
    // Ensure a new frame loop starts if we were at game over
    this.lastTime = performance.now();
    requestAnimationFrame(this.animate);
  }

  showOverlay() {
    this.overlayEl.hidden = false;
    // Check if this score qualifies for leaderboard
    const topScore = this.leaderboard.getTopScore();
    const scoreInput = document.getElementById('score-input');
    if (this.score > topScore || this.score >= 5) { // Show input for high scores or scores >= 5
      scoreInput.hidden = false;
      document.getElementById('player-name').focus();
    } else {
      scoreInput.hidden = true;
    }
  }

  hideOverlay() {
    this.overlayEl.hidden = true;
  }

  saveScore(playerName) {
    const rank = this.leaderboard.addScore(playerName, this.score, this.difficulty);
    return rank;
  }

  getLeaderboard() {
    return this.leaderboard;
  }

  updateScore(increment = 0) {
    this.score += increment;
    this.scoreEl.textContent = this.score;
  }

  onJump() {
    if (this.gameOver) {
      this.restart();
      return;
    }
    this.bird.jump();
  }

  fixedUpdate() {
    this.bird.update();
    this.pipes.update(this.tickMs);
    this.pipes.checkScore(this.bird.getBounds(), () => this.updateScore(1));

    // Ground and ceiling
    if (this.bird.y + this.bird.height >= this.canvas.height || this.bird.y <= 0) {
      this.gameOver = true;
    }

    if (this.pipes.collides(this.bird.getBounds())) {
      this.gameOver = true;
    }
  }

  render() {
    this.renderer.clear(this.canvas.width, this.canvas.height);
    this.renderer.drawPipes(this.pipes.pipes, this.canvas.height);
    this.renderer.drawBird(this.bird);
  }

  animate(now) {
    const dt = now - this.lastTime;
    this.lastTime = now;
    this.accumulator += dt;

    while (this.accumulator >= this.tickMs && !this.gameOver) {
      this.fixedUpdate();
      this.accumulator -= this.tickMs;
    }

    this.render();

    if (this.gameOver) {
      this.showOverlay();
      return;
    }
    requestAnimationFrame(this.animate);
  }
}


