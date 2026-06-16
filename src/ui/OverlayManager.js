// src/ui/OverlayManager.js

export class OverlayManager {
  /**
   * @param {function} onStart     called when player clicks "Start Application"
   * @param {function} onRestart   called when player clicks "Try Again" / "Play Again"
   */
  constructor(onStart, onRestart) {
    // Cache all overlay elements and interactive controls
    this._start     = document.getElementById('startOverlay');
    this._lose      = document.getElementById('loseOverlay');
    this._win       = document.getElementById('winOverlay');
    this._hitLabel  = document.getElementById('obstacleHitLabel');

    // Wire up buttons
    document.getElementById('startBtn')    .addEventListener('click', onStart);
    document.getElementById('loseTryAgain').addEventListener('click', onRestart);
    document.getElementById('winTryAgain') .addEventListener('click', onRestart);
  }

  showStart() {
    this._start.style.display = 'flex';
    this._lose.style.display  = 'none';
    this._win.style.display   = 'none';
  }

  showLose(hitLabel = '') {
    this._hitLabel.textContent   = hitLabel ? `Eliminated at: ${hitLabel}` : '';
    this._hitLabel.style.display = hitLabel ? 'inline-block' : 'none';
    this._lose.style.display     = 'flex';
  }

  showWin() {
    this._win.style.display = 'flex';
  }

  hideAll() {
    this._start.style.display = 'none';
    this._lose.style.display  = 'none';
    this._win.style.display   = 'none';
  }
}