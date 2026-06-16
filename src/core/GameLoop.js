// src/core/GameLoop.js

import { DELTA_CAP } from '../config/constants.js';

export class GameLoop {
  /**
   * @param {function(delta: number, now: number): void} updateFn
   *   Called every frame with:
   *     delta — seconds since last frame (capped at DELTA_CAP)
   *     now   — current timestamp from performance.now()
   */
  constructor(updateFn) {
    this._updateFn   = updateFn;
    this._lastTime   = performance.now();
    this._rafId      = null;
    this._running    = false;
  }

  start() {
    if (this._running) return;
    this._running  = true;
    this._lastTime = performance.now();
    this._tick();
  }

  stop() {
    this._running = false;
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  _tick() {
    // Arrow function preserves `this` context — no .bind(this) needed
    this._rafId = requestAnimationFrame(() => {
      const now   = performance.now();
      const delta = Math.min((now - this._lastTime) / 1000, DELTA_CAP);
      this._lastTime = now;
      this._updateFn(delta, now);
      if (this._running) this._tick();
    });
  }
}