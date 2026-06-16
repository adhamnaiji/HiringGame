// src/systems/LabelProjector.js

import * as THREE from 'three';
import { LABEL_OFFSET_Y } from '../config/constants.js';

export class LabelProjector {
  constructor() {
    // Reusable scratch vector — never allocate inside the per-frame loop
    this._vec = new THREE.Vector3();
  }

  /**
   * Project every obstacle's world position to 2D screen coordinates
   * and update its label div's CSS position.
   *
   * @param {Obstacle[]}       obstacles  array of Obstacle instances
   * @param {THREE.Camera}     camera
   */
  update(obstacles, camera) {
    obstacles.forEach(obs => this._project(obs, camera));
  }

  _project(obs, camera) {
    // Sample a point LABEL_OFFSET_Y units above the cube center
    this._vec.copy(obs.mesh.position);
    this._vec.y += LABEL_OFFSET_Y;

    // Convert world coords → Normalised Device Coords (-1 to +1)
    this._vec.project(camera);

    // z > 1 means the point is behind the near clipping plane → hide
    if (this._vec.z > 1) {
      obs.labelEl.style.display = 'none';
      return;
    }

    // NDC → CSS pixels
    const x = ( this._vec.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-this._vec.y * 0.5 + 0.5) * window.innerHeight;

    obs.labelEl.style.display = 'block';
    obs.labelEl.style.left    = `${x}px`;
    obs.labelEl.style.top     = `${y}px`;
  }
}