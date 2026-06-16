// src/world/Track.js

import * as THREE from 'three';
import { TRACK_LENGTH, GROUND_Y, LANE_X } from '../config/constants.js';

export class Track {
  /**
   * @param {THREE.Scene} scene
   */
  constructor(scene) {
    this._scene = scene;
    this._build();
  }

  _build() {
    this._buildGround();
    this._buildDividers();
    this._buildWalls();
  }

  _buildGround() {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(10, TRACK_LENGTH),
      new THREE.MeshLambertMaterial({ color: 0x22223a }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(0, GROUND_Y, -TRACK_LENGTH / 2);
    mesh.receiveShadow = true;
    this._scene.add(mesh);
  }

  _buildDividers() {
    // One thin flat box per lane boundary (left edge, center, right edge)
    const mat = new THREE.MeshBasicMaterial({ color: 0x44445a });
    LANE_X.forEach(x => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.02, TRACK_LENGTH),
        mat,
      );
      mesh.position.set(x, GROUND_Y + 0.01, -TRACK_LENGTH / 2);
      this._scene.add(mesh);
    });
  }

  _buildWalls() {
    // Translucent side walls to frame the track
    const mat = new THREE.MeshLambertMaterial({
      color: 0x2a2a4a,
      transparent: true,
      opacity: 0.6,
    });
    [-5.1, 5.1].forEach(x => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 1.5, TRACK_LENGTH),
        mat,
      );
      mesh.position.set(x, 0.25, -TRACK_LENGTH / 2);
      this._scene.add(mesh);
    });
  }
}