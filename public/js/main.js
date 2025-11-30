import { FIELD, drawField } from './field.js';
import { setupInput, getInputState } from './input.js';
import { Car } from './car.js';
import { Ball } from './ball.js';
import { handlePhysics } from './physics.js';
import { setupHUD, updateHUD } from './ui.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Ensure canvas size matches FIELD constants
canvas.width = FIELD.width;
canvas.height = FIELD.height;

const car = new Car();
const ball = new Ball();

const state = {
  car,
  ball,
  score: { left: 0, right: 0 },
  lastGoalSide: null,
  goalMessageTimer: 0,
  goalCooldown: 0,
  dt: 0,
};

let lastTime = 0;
let running = false;

function update(dt) {
  const input = getInputState();

  car.update(dt, input);
  ball.update(dt);
  handlePhysics(state, dt);

  // Store dt for HUD timers
  state.dt = dt;
}

function render() {
  drawField(ctx);
  ball.render(ctx);
  car.render(ctx);
  updateHUD(state);
}

function loop(timestamp) {
  if (!running) return;

  if (!lastTime) lastTime = timestamp;
  let dt = (timestamp - lastTime) / 1000; // seconds
  lastTime = timestamp;

  // Clamp dt to avoid big jumps on tab switch
  dt = Math.min(dt, 0.033); // ~30 FPS max step

  update(dt);
  render();

  requestAnimationFrame(loop);
}

function startGame() {
  if (running) return;
  running = true;
  lastTime = 0;
  requestAnimationFrame(loop);
}

// Initial setup
setupInput();
setupHUD();
render(); // draw initial frame
startGame();