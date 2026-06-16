// src/core/SceneManager.js

import * as THREE from 'three';
import {
  SCENE_BG_COLOR, FOG_NEAR, FOG_FAR,
  CAMERA_FOV, CAMERA_NEAR, CAMERA_FAR, CAMERA_POSITION, CAMERA_LOOKAT,
  AMBIENT_COLOR, AMBIENT_INTENSITY,
  DIR_LIGHT_COLOR, DIR_LIGHT_INTENSITY, DIR_LIGHT_POSITION,
  FILL_LIGHT_COLOR, FILL_LIGHT_INTENSITY,
} from '../config/constants.js';

export class SceneManager {
  constructor() {
    // ── Scene ───────────────────────────────────────
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(SCENE_BG_COLOR);
    this.scene.fog = new THREE.Fog(SCENE_BG_COLOR, FOG_NEAR, FOG_FAR);

    // ── Camera ──────────────────────────────────────
    this.camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      window.innerWidth / window.innerHeight,
      CAMERA_NEAR,
      CAMERA_FAR,
    );
    this.camera.position.set(CAMERA_POSITION.x, CAMERA_POSITION.y, CAMERA_POSITION.z);
    this.camera.lookAt(CAMERA_LOOKAT.x, CAMERA_LOOKAT.y, CAMERA_LOOKAT.z);

    // ── Lighting ─────────────────────────────────────
    this._buildLights();

    // Update camera aspect ratio on resize
    window.addEventListener('resize', () => this._onResize());
  }

  _buildLights() {
    // Soft ambient fill
    const ambient = new THREE.AmbientLight(AMBIENT_COLOR, AMBIENT_INTENSITY);
    this.scene.add(ambient);

    // Sun-like directional light with shadows
    const dirLight = new THREE.DirectionalLight(DIR_LIGHT_COLOR, DIR_LIGHT_INTENSITY);
    dirLight.position.set(
      DIR_LIGHT_POSITION.x,
      DIR_LIGHT_POSITION.y,
      DIR_LIGHT_POSITION.z,
    );
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width  = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near   = 0.5;
    dirLight.shadow.camera.far    = 100;
    dirLight.shadow.camera.left   = -20;
    dirLight.shadow.camera.right  = 20;
    dirLight.shadow.camera.top    = 20;
    dirLight.shadow.camera.bottom = -20;
    this.scene.add(dirLight);

    // Cool blue fill from below to add depth
    const fill = new THREE.DirectionalLight(FILL_LIGHT_COLOR, FILL_LIGHT_INTENSITY);
    fill.position.set(-5, -5, -10);
    this.scene.add(fill);
  }

  _onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
  }
}