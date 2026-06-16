// src/entities/Obstacle.js

import * as THREE from 'three';
import {
  LANE_X,
  OBSTACLE_SIZE,
  OBSTACLE_SPAWN_Z,
  OBSTACLE_SPIN_Y,
  OBSTACLE_SPIN_X,
  LABEL_META,
} from '../config/constants.js';

export class Obstacle {
  /**
   * @param {THREE.Scene}     scene
   * @param {number}          lane          0 | 1 | 2
   * @param {string}          label         one of OBSTACLE_LABELS
   * @param {HTMLElement}     labelContainer  the #labelContainer div
   */
  constructor(scene, lane, label, labelContainer) {
    this._scene  = scene;
    this.label   = label;

    const meta = LABEL_META[label] || { accent: '#00aecd', hex: 0x00aecd };

    this.mesh    = this._buildMesh(lane, meta);
    this.labelEl = this._buildLabel(label, meta);

    scene.add(this.mesh);
    labelContainer.appendChild(this.labelEl);
  }

  _buildMesh(lane, meta) {
    const dark = 0x1a1a3a;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(OBSTACLE_SIZE, OBSTACLE_SIZE, OBSTACLE_SIZE),
      [
        new THREE.MeshLambertMaterial({ color: dark     }),  // +X right
        new THREE.MeshLambertMaterial({ color: dark     }),  // -X left
        new THREE.MeshLambertMaterial({ color: meta.hex }),  // +Y top  (accent)
        new THREE.MeshLambertMaterial({ color: dark     }),  // -Y bottom
        new THREE.MeshLambertMaterial({ color: meta.hex }),  // +Z front (accent)
        new THREE.MeshLambertMaterial({ color: dark     }),  // -Z back
      ],
    );
    mesh.position.set(LANE_X[lane], 0.3, OBSTACLE_SPAWN_Z);
    mesh.castShadow = true;
    return mesh;
  }

  _buildLabel(label, meta) {
    const el = document.createElement('div');
    el.className   = 'obs-label';
    el.textContent = label;
    el.style.color = meta.accent;   // drives both border and ::after tick via currentColor
    return el;
  }

  /**
   * Advance the obstacle toward the player.
   * @param {number} delta   seconds since last frame
   * @param {number} speed   current world speed
   */
  update(delta, speed) {
    this.mesh.position.z += speed * delta;
    this.mesh.rotation.y += OBSTACLE_SPIN_Y * delta;
    this.mesh.rotation.x += OBSTACLE_SPIN_X * delta;
  }

  // Has the obstacle travelled past the player/camera?
  get isPastCamera() {
    return this.mesh.position.z > 14;
  }

  // Remove mesh from scene AND label div from DOM
  destroy() {
    this._scene.remove(this.mesh);
    this.labelEl.remove();
  }

  // Hide the label (called when game pauses)
  hideLabel() {
    this.labelEl.style.display = 'none';
  }
}