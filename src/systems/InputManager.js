// src/systems/InputManager.js

export class InputManager {
  constructor() {
    // Map of key name → boolean (true = currently held)
    this._keys = new Map();

    window.addEventListener('keydown', e => this._keys.set(e.key, true));
    window.addEventListener('keyup',   e => this._keys.set(e.key, false));
  }

  /**
   * Returns true if the given key is currently held down.
   * Accepts either the standard KeyboardEvent.key value ('ArrowLeft')
   * or a character ('a', 'A').
   *
   * @param  {...string} keys  One or more key names (OR logic)
   * @returns {boolean}
   */
  isDown(...keys) {
    return keys.some(k => this._keys.get(k) === true);
  }

  // Release all keys — useful when the game pauses or a modal opens
  // so stale key state does not carry over
  flush() {
    this._keys.clear();
  }
}