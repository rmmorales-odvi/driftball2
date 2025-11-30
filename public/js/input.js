const keys = {
  up: false,
  down: false,
  left: false,
  right: false,
};

let initialized = false;

function mapKey(code) {
  switch (code) {
    case 'KeyW':
    case 'ArrowUp':
      return 'up';
    case 'KeyS':
    case 'ArrowDown':
      return 'down';
    case 'KeyA':
    case 'ArrowLeft':
      return 'left';
    case 'KeyD':
    case 'ArrowRight':
      return 'right';
    default:
      return null;
  }
}

/**
 * Sets up global keyboard listeners for WASD and arrow keys.
 * Call once from the main entrypoint.
 */
export function setupInput() {
  if (initialized) return;
  initialized = true;

  window.addEventListener('keydown', (e) => {
    const mapped = mapKey(e.code);
    if (mapped) {
      keys[mapped] = true;
      // Prevent arrow keys from scrolling the page
      if (
        e.code === 'ArrowUp' ||
        e.code === 'ArrowDown' ||
        e.code === 'ArrowLeft' ||
        e.code === 'ArrowRight'
      ) {
        e.preventDefault();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    const mapped = mapKey(e.code);
    if (mapped) {
      keys[mapped] = false;
    }
  });
}

/**
 * Get a snapshot of the current input state.
 */
export function getInputState() {
  return {
    up: keys.up,
    down: keys.down,
    left: keys.left,
    right: keys.right,
  };
}