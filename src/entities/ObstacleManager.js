// src/entities/ObstacleManager.js

import { Obstacle } from './Obstacle.js';
import {
  OBSTACLE_LABELS,
  OBSTACLE_INITIAL_SPEED,
  OBSTACLE_SPEED_INCREMENT,
  OBSTACLE_SPEED_INTERVAL,
  SPAWN_INTERVAL_INITIAL,
  SPAWN_INTERVAL_MIN,
  SPAWN_INTERVAL_DECREMENT,
  SPAWN_INTERVAL_STEP,
} from '../config/constants.js';

export class ObstacleManager {
  /**
   * @param {THREE.Scene}   scene
   * @param {HTMLElement}   labelContainer
   */
  constructor(scene, labelContainer) {
    this._scene           = scene;
    this._labelContainer  = labelContainer;
    this._obstacles       = [];
    this._speed           = OBSTACLE_INITIAL_SPEED;
    this._spawnInterval   = SPAWN_INTERVAL_INITIAL;
    this._lastSpawnTime   = 0;
    this._gameStartTime   = 0;
  }

  get obstacles()     { return this._obstacles; }
  get currentSpeed()  { return this._speed; }

  /**
   * Called by the game loop every frame.
   * @param {number} delta   seconds since last frame
   * @param {number} now     performance.now() timestamp
   */
  update(delta, now) {
    const elapsed = now - this._gameStartTime;

    // Ramp speed: +OBSTACLE_SPEED_INCREMENT every OBSTACLE_SPEED_INTERVAL ms
    this._speed = OBSTACLE_INITIAL_SPEED +
      Math.floor(elapsed / OBSTACLE_SPEED_INTERVAL) * OBSTACLE_SPEED_INCREMENT;

    // Compress spawn interval as game progresses
    this._spawnInterval = Math.max(
      SPAWN_INTERVAL_MIN,
      SPAWN_INTERVAL_INITIAL - Math.floor(elapsed / SPAWN_INTERVAL_STEP) * SPAWN_INTERVAL_DECREMENT,
    );

    // Spawn a new obstacle if enough time has passed
    if (now - this._lastSpawnTime > this._spawnInterval) {
      this._spawn();
      this._lastSpawnTime = now;
    }

    // Update and cull each obstacle (iterate backwards for safe splice)
    for (let i = this._obstacles.length - 1; i >= 0; i--) {
      const obs = this._obstacles[i];
      obs.update(delta, this._speed);

      if (obs.isPastCamera) {
        obs.destroy();
        this._obstacles.splice(i, 1);
      }
    }
  }

  _spawn() {
    const lane  = Math.floor(Math.random() * 3);
    const label = OBSTACLE_LABELS[Math.floor(Math.random() * OBSTACLE_LABELS.length)];
    const obs   = new Obstacle(this._scene, lane, label, this._labelContainer);
    this._obstacles.push(obs);
  }

  // Hide all labels (for pause/end state)
  hideAllLabels() {
    this._obstacles.forEach(obs => obs.hideLabel());
  }

  // Destroy all obstacles and reset parameters
  reset(now) {
    this._obstacles.forEach(obs => obs.destroy());
    this._obstacles       = [];
    this._speed           = OBSTACLE_INITIAL_SPEED;
    this._spawnInterval   = SPAWN_INTERVAL_INITIAL;
    this._lastSpawnTime   = now;
    this._gameStartTime   = now;
  }
}