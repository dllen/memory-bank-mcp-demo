export class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
  }

  clear(width, height) {
    this.ctx.clearRect(0, 0, width, height);
    // Simple background
    const grd = this.ctx.createLinearGradient(0, 0, 0, height);
    grd.addColorStop(0, '#7dd3fc');
    grd.addColorStop(1, '#38bdf8');
    this.ctx.fillStyle = grd;
    this.ctx.fillRect(0, 0, width, height);
  }

  drawBird(bird) {
    const { x, y, width, height, rotation } = bird;
    this.ctx.save();
    this.ctx.translate(x + width / 2, y + height / 2);
    this.ctx.rotate(rotation);
    this.ctx.fillStyle = '#fde68a';
    this.ctx.strokeStyle = '#b45309';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    // Use regular rect instead of roundRect for better compatibility
    this.ctx.rect(-width / 2, -height / 2, width, height);
    this.ctx.fill();
    this.ctx.stroke();
    // Beak
    this.ctx.fillStyle = '#f59e0b';
    this.ctx.beginPath();
    this.ctx.moveTo(width / 2 - 2, -4);
    this.ctx.lineTo(width / 2 + 8, 0);
    this.ctx.lineTo(width / 2 - 2, 4);
    this.ctx.closePath();
    this.ctx.fill();
    // Eye
    this.ctx.fillStyle = '#111827';
    this.ctx.beginPath();
    this.ctx.arc(4, -4, 2.5, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  drawPipes(pipes, canvasHeight) {
    this.ctx.fillStyle = '#10b981';
    this.ctx.strokeStyle = '#065f46';
    this.ctx.lineWidth = 2;
    for (const p of pipes) {
      this.ctx.beginPath();
      // Use regular rect instead of roundRect for better compatibility
      this.ctx.rect(p.x, p.y, p.width, p.height);
      this.ctx.fill();
      this.ctx.stroke();
      // Lip
      const lipHeight = 10;
      const lipY = p.isTop ? p.height - lipHeight : p.y;
      this.ctx.fillStyle = '#34d399';
      this.ctx.fillRect(p.x - 2, p.isTop ? lipY : p.y - 2, p.width + 4, lipHeight + 4);
      this.ctx.fillStyle = '#10b981';
    }
  }
}


