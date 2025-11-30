import { FIELD } from "./field.js";

const CAR_LENGTH = 40;
const CAR_WIDTH = 25;

const ACCEL = 600; // forward acceleration
const BRAKE_ACCEL = 400; // backward / brake
const MAX_SPEED = 550;
const FRICTION = 2.5; // linear drag
const TURN_SPEED = 3.0; // base turning speed
const DRIFT_FACTOR = 4.0; // how quickly sideways speed is reduced

export class Car {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = FIELD.width * 0.25;
    this.y = FIELD.height / 2;
    this.angle = 0; // radians, 0 = facing right
    this.vx = 0;
    this.vy = 0;
  }

  update(dt, input) {
    // dt in seconds
    const forwardX = Math.cos(this.angle);
    const forwardY = Math.sin(this.angle);
    const rightX = -forwardY;
    const rightY = forwardX;

    // Acceleration from input
    let ax = 0;
    let ay = 0;

    if (input.up) {
      ax += forwardX * ACCEL;
      ay += forwardY * ACCEL;
    }
    if (input.down) {
      ax -= forwardX * BRAKE_ACCEL;
      ay -= forwardY * BRAKE_ACCEL;
    }

    this.vx += ax * dt;
    this.vy += ay * dt;

    // Clamp speed
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > MAX_SPEED) {
      const s = MAX_SPEED / speed;
      this.vx *= s;
      this.vy *= s;
    }

    // Steering: turn more the faster you go
    let steer = 0;
    if (input.left) steer -= 1;
    if (input.right) steer += 1;

    if (steer !== 0 && speed > 5) {
      const speedFactor = Math.min(1, speed / 250);
      this.angle += steer * TURN_SPEED * speedFactor * dt;
    }

    // Decompose velocity into forward and sideways components
    let forwardSpeed = this.vx * forwardX + this.vy * forwardY;
    let sideSpeed = this.vx * rightX + this.vy * rightY;

    // Apply drift: kill sideways velocity more slowly to allow sliding
    const driftDamp = Math.max(0, 1 - DRIFT_FACTOR * dt);
    sideSpeed *= driftDamp;

    // Recompose velocity
    this.vx = forwardX * forwardSpeed + rightX * sideSpeed;
    this.vy = forwardY * forwardSpeed + rightY * sideSpeed;

    // Global friction
    const frictionFactor = Math.max(0, 1 - FRICTION * dt);
    this.vx *= frictionFactor;
    this.vy *= frictionFactor;

    // Integrate position
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Keep car within field bounds; soft bounce off walls
    const minX = FIELD.margin + CAR_LENGTH * 0.5;
    const maxX = FIELD.width - FIELD.margin - CAR_LENGTH * 0.5;
    const minY = FIELD.margin + CAR_WIDTH * 0.5;
    const maxY = FIELD.height - FIELD.margin - CAR_WIDTH * 0.5;

    if (this.x < minX) {
      this.x = minX;
      if (this.vx < 0) this.vx *= -0.4;
    } else if (this.x > maxX) {
      this.x = maxX;
      if (this.vx > 0) this.vx *= -0.4;
    }

    if (this.y < minY) {
      this.y = minY;
      if (this.vy < 0) this.vy *= -0.4;
    } else if (this.y > maxY) {
      this.y = maxY;
      if (this.vy > 0) this.vy *= -0.4;
    }
  }

  render(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    // Body
    ctx.fillStyle = "#f44336";
    ctx.fillRect(-CAR_LENGTH / 2, -CAR_WIDTH / 2, CAR_LENGTH, CAR_WIDTH);

    // Roof stripe
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-10, -CAR_WIDTH / 2 + 4, 20, CAR_WIDTH - 8);

    // Front bumper highlight
    ctx.fillStyle = "#ffd54f";
    ctx.fillRect(CAR_LENGTH / 2 - 6, -CAR_WIDTH / 2, 6, CAR_WIDTH);

    ctx.restore();
  }

  getRadius() {
    // approximate the car as a circle for collisions
    return CAR_LENGTH * 0.6;
  }
}
