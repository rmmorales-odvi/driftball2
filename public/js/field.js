export const FIELD = {
  width: 960,
  height: 540,
  margin: 40,
  lineColor: '#ffffff',
  grassColor: '#106410',
  centerCircleRadius: 70,
  goalWidth: 160,
  goalDepth: 40,
};

export function getLeftGoalRect() {
  const y = (FIELD.height - FIELD.goalWidth) / 2;
  return {
    x: 0,
    y,
    width: FIELD.goalDepth,
    height: FIELD.goalWidth,
  };
}

export function getRightGoalRect() {
  const y = (FIELD.height - FIELD.goalWidth) / 2;
  return {
    x: FIELD.width - FIELD.goalDepth,
    y,
    width: FIELD.goalDepth,
    height: FIELD.goalWidth,
  };
}

/**
 * Returns true if the ball center is inside the left goal area.
 * ball: { x, y, radius }
 */
export function isInLeftGoal(ball) {
  const g = getLeftGoalRect();
  return (
    ball.x > g.x &&
    ball.x < g.x + g.width &&
    ball.y > g.y &&
    ball.y < g.y + g.height
  );
}

/**
 * Returns true if the ball center is inside the right goal area.
 * ball: { x, y, radius }
 */
export function isInRightGoal(ball) {
  const g = getRightGoalRect();
  return (
    ball.x > g.x &&
    ball.x < g.x + g.width &&
    ball.y > g.y &&
    ball.y < g.y + g.height
  );
}

/**
 * Draw the pitch, center line, circle, and goals.
 */
export function drawField(ctx) {
  // Background grass
  ctx.fillStyle = FIELD.grassColor;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);

  ctx.strokeStyle = FIELD.lineColor;
  ctx.lineWidth = 3;

  // Outer rectangle (slightly inset from canvas edges)
  ctx.strokeRect(
    FIELD.margin,
    FIELD.margin,
    FIELD.width - FIELD.margin * 2,
    FIELD.height - FIELD.margin * 2
  );

  // Halfway line
  ctx.beginPath();
  ctx.moveTo(FIELD.width / 2, FIELD.margin);
  ctx.lineTo(FIELD.width / 2, FIELD.height - FIELD.margin);
  ctx.stroke();

  // Center circle
  ctx.beginPath();
  ctx.arc(
    FIELD.width / 2,
    FIELD.height / 2,
    FIELD.centerCircleRadius,
    0,
    Math.PI * 2
  );
  ctx.stroke();

  // Center spot
  ctx.beginPath();
  ctx.arc(FIELD.width / 2, FIELD.height / 2, 4, 0, Math.PI * 2);
  ctx.fillStyle = FIELD.lineColor;
  ctx.fill();

  // Goals
  const left = getLeftGoalRect();
  const right = getRightGoalRect();

  ctx.strokeStyle = '#ffdd55';
  ctx.lineWidth = 2;

  ctx.strokeRect(left.x, left.y, left.width, left.height);
  ctx.strokeRect(right.x, right.y, right.width, right.height);
}