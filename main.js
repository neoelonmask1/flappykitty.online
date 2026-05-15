// main.js — Entry point
import { initGame } from './game.js';
import { CONFIG } from './config.js';

// Validate canvas exists before proceeding
const canvas = document.getElementById('gameCanvas');
if (!canvas) {
  console.error('Canvas element with id "gameCanvas" not found in HTML');
  throw new Error('Canvas not found');
}

// Initialize game
initGame(canvas);
handleResize(canvas);

// Optimize resize with debounce to avoid performance issues
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => handleResize(canvas), 150);
});

/**
 * Handle canvas resize and scaling
 * @param {HTMLCanvasElement} canvas
 */
function handleResize(canvas) {
  const windowW = window.innerWidth;
  const windowH = window.innerHeight;
  const scale = Math.min(windowW / CONFIG.CANVAS_W, windowH / CONFIG.CANVAS_H);
  
  // Set actual canvas resolution (not blurry)
  canvas.width = CONFIG.CANVAS_W;
  canvas.height = CONFIG.CANVAS_H;
  
  // Scale CSS for display
  canvas.style.width = Math.floor(CONFIG.CANVAS_W * scale) + 'px';
  canvas.style.height = Math.floor(CONFIG.CANVAS_H * scale) + 'px';
  
  // Scale drawing context for crisp rendering
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
}
