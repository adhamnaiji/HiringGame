// src/systems/CollisionSystem.js

import * as THREE from 'three';

export class CollisionSystem {
  constructor() {
    // Reusable Box3 instances to avoid per-frame allocation
    this._playerBox = new THREE.Box3();
    this._obsBox    = new THREE.Box3();
  }

  /**
   * Check the player mesh against all active obstacles.
   *
   * @param   {THREE.Mesh}  playerMesh
   * @param   {Obstacle[]}  obstacles
   * @returns {Obstacle|null}   the first colliding obstacle, or null
   */
  check(playerMesh, obstacles) {
    this._playerBox.setFromObject(playerMesh);

    for (const obs of obstacles) {
      this._obsBox.setFromObject(obs.mesh);
      if (this._playerBox.intersectsBox(this._obsBox)) {
        return obs;   // caller decides what to do
      }
    }
    return null;
  }
}