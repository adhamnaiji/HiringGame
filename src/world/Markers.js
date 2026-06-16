// src/world/Markers.js

import * as THREE from 'three';
import {
  MARKER_COUNT,
  MARKER_SPACING,
  GROUND_Y,
} from '../config/constants.js';

export class Markers {
  /**
   * @param {THREE.Scene} scene
   */
  constructor(scene) {
    this._scene   = scene;
    this._markers = [];
    this._build();
  }

  _build() {
    const geo = new THREE.BoxGeometry(9.8, 0.01, 0.12);
    const mat = new THREE.MeshBasicMaterial({ color: 0x33334a });

    for (let i = 0; i < MARKER_COUNT; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, GROUND_Y + 0.01, -i * MARKER_SPACING);
      this._scene.add(mesh);
      this._markers.push(mesh);
    }
  }

  /**
   * Scroll markers toward the player. When one passes z=10 (behind
   * the camera) it is teleported to the back of the queue.
   *
   * @param {number} delta   seconds since last frame
   * @param {number} speed   current obstacle speed (we match it)
   */
  update(delta, speed) {
    const wrapDistance = MARKER_COUNT * MARKER_SPACING;

    this._markers.forEach(m => {
      m.position.z += speed * delta;
      if (m.position.z > 10) {
        m.position.z -= wrapDistance;
      }
    });
  }

  // Reset all markers to their initial positions
  reset() {
    this._markers.forEach((m, i) => {
      m.position.z = -i * MARKER_SPACING;
    });
  }
}