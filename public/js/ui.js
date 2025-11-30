const hudEl = document.getElementById('hud');

let leftScoreEl = null;
let rightScoreEl = null;
let infoEl = null;
let lastGoalEl = null;

function ensureHudStructure() {
  if (!hudEl) return;

  if (leftScoreEl && rightScoreEl && infoEl && lastGoalEl) {
    return;
  }

  hudEl.innerHTML = `
    <div class="left">
      <span class="label">Score L:</span>
      <span id="score-left">0</span>
      <span class="label">Score R:</span>
      <span id="score-right">0</span>
    </div>
    <div class="right">
      <span class="label" id="info-text">WASD or arrows to drive, push the ball into a goal.</span>
      <span class="label" id="last-goal-text"></span>
    </div>
  `;

  leftScoreEl = document.getElementById('score-left');
  rightScoreEl = document.getElementById('score-right');
  infoEl = document.getElementById('info-text');
  lastGoalEl = document.getElementById('last-goal-text');
}

export function setupHUD() {
  ensureHudStructure();
}

export function updateHUD(state) {
  ensureHudStructure();
  if (!leftScoreEl || !rightScoreEl) return;

  const leftScore = state.score.left || 0;
  const rightScore = state.score.right || 0;

  leftScoreEl.textContent = String(leftScore);
  rightScoreEl.textContent = String(rightScore);

  if (state.goalMessageTimer && state.goalMessageTimer > 0 && state.lastGoalSide) {
    if (lastGoalEl) {
      lastGoalEl.textContent = `Goal for ${state.lastGoalSide.toUpperCase()}!`;
    }
  } else if (lastGoalEl) {
    lastGoalEl.textContent = '';
  }

  if (state.goalMessageTimer && state.goalMessageTimer > 0) {
    state.goalMessageTimer = Math.max(0, state.goalMessageTimer - state.dt);
  }
}