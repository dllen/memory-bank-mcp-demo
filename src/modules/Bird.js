export class Bird {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 34;
    this.height = 24;
    this.velocityY = 0;
    this.gravity = 0.5;
    this.jumpStrength = -7.5;
    this.maxFallSpeed = 10;
    this.rotation = 0;
  }

  jump() {
    this.velocityY = this.jumpStrength;
  }

  update() {
    this.velocityY += this.gravity;
    if (this.velocityY > this.maxFallSpeed) this.velocityY = this.maxFallSpeed;
    this.y += this.velocityY;

    const clampedVel = Math.max(-8, Math.min(8, this.velocityY));
    this.rotation = (clampedVel / 8) * 0.8; // radians, nose up on jump
  }

  getBounds() {
    return { x: this.x, y: this.y, width: this.width, height: this.height };
  }
}


