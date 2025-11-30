import { FIELD } from "./field.js";

const BALL_RADIUS = 10;
const FRICTION = 1.5; // slows the ball over time

export class Ball {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = FIELD.width * 0.65;
    this.y = FIELD.height / 2;
    this.vx = 0;
    this.vy = 0;
  }

  update(dt) {
    // Integrate velocity
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Apply friction
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > 0) {
      const frictionFactor = Math.max(0, 1 - FRICTION * dt);
      this.vx *= frictionFactor;
      this.vy *= frictionFactor;

      // Snap very low speeds to zero
      if (Math.hypot(this.vx, this.vy) < 5) {
        this.vx = 0;
        this.vy = 0;
      }
    }

    // Basic wall collision to keep ball inside pitch bounds (excluding goal depth).
    const minX = FIELD.margin + BALL_RADIUS;
    const maxX = FIELD.width - FIELD.margin - BALL_RADIUS;
    const minY = FIELD.margin + BALL_RADIUS;
    const maxY = FIELD.height - FIELD.margin - BALL_RADIUS;

    if (this.x < minX) {
      this.x = minX;
      if (this.vx < 0) this.vx *= -0.6;
    } else if (this.x > maxX) {
      this.x = maxX;
      if (this.vx > 0) this.vx *= -0.6;
    }

    if (this.y < minY) {
      this.y = minY;
      if (this.vy < 0) this.vy *= -0.6;
    } else if (this.y > maxY) {
      this.y = maxY;
      if (this.vy > 0) this.vy *= -0.6;
    }
  }

  render(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);

    // Outer circle
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    // Simple pattern
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, BALL_RADIUS * 0.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  getRadius() {
    return BALL_RADIUS;
  }
}
