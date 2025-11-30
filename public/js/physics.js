import { isInLeftGoal, isInRightGoal } from './field.js';

const CAR_BALL_BOUNCE = 1.1;
const MIN_IMPACT_SPEED = 40;

function resolveCarBallCollision(car, ball) {
  const dx = ball.x - car.x;
  const dy = ball.y - car.y;
  const dist = Math.hypot(dx, dy);
  const minDist = ball.getRadius() + car.getRadius();

  if (dist === 0 || dist >= minDist) {
    return;
  }

  const nx = dx / dist;
  const ny = dy / dist;

  // Push ball out of the car
  const penetration = minDist - dist;
  ball.x += nx * penetration;
  ball.y += ny * penetration;

  // Transfer some of the car's speed to the ball
  const carSpeedAlongNormal = car.vx * nx + car.vy * ny;
  if (carSpeedAlongNormal < MIN_IMPACT_SPEED) {
    return;
  }

  const impulse = carSpeedAlongNormal * CAR_BALL_BOUNCE;
  ball.vx += nx * impulse;
  ball.vy += ny * impulse;
}

function handleGoals(state) {
  const { ball } = state;

  if (state.goalCooldown > 0) {
    return;
  }

  let side = null;
  if (isInLeftGoal(ball)) {
    side = 'left';
  } else if (isInRightGoal(ball)) {
    side = 'right';
  }

  if (!side) return;

  state.score[side] = (state.score[side] || 0) + 1;
  state.lastGoalSide = side;
  state.goalMessageTimer = 2.0;
  state.goalCooldown = 1.0;

  // Reset positions
  if (typeof state.car.reset === 'function') {
    state.car.reset();
  }
  if (typeof state.ball.reset === 'function') {
    state.ball.reset();
  }
}

export function handlePhysics(state, dt) {
  const { car, ball } = state;

  // Car-ball collision
  resolveCarBallCollision(car, ball);

  // Goal cooldown timer
  if (state.goalCooldown && state.goalCooldown > 0) {
    state.goalCooldown = Math.max(0, state.goalCooldown - dt);
  }

  // Goal detection
  handleGoals(state);
}