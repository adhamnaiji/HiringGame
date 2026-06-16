// src/ui/HUD.js

import { WIN_DURATION_MS } from '../config/constants.js';

export class HUD {
  constructor() {
    // Cache DOM references once — never query the DOM in update()
    this._timer = document.getElementById('timerDisplay');
    this._speed = document.getElementById('speedDisplay');
  }

  /**
   * @param {number} elapsed   ms since game start
   * @param {number} speed     current obstacle speed
   */
  update(elapsed, speed) {
    const remaining = Math.max(0, (WIN_DURATION_MS - elapsed) / 1000);

    this._timer.textContent = `⏱ ${remaining.toFixed(1)}s`;
    this._timer.style.color = remaining < 5 ? '#e50051' : '#ffffff';
    this._speed.textContent = `Speed: ${speed.toFixed(0)}`;
  }

  reset() {
    this._timer.textContent = `⏱ ${(WIN_DURATION_MS / 1000).toFixed(1)}s`;
    this._timer.style.color = '#ffffff';
    this._speed.textContent = 'Speed: 8';
  }
}