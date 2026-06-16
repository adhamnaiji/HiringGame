// src/core/Renderer.js

import * as THREE from 'three';

export class Renderer {
  constructor() {
    this._renderer = new THREE.WebGLRenderer({ antialias: true });
    this._renderer.setSize(window.innerWidth, window.innerHeight);
    this._renderer.setPixelRatio(window.devicePixelRatio);
    this._renderer.shadowMap.enabled = true;
    this._renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Append the canvas element to the document body
    document.body.appendChild(this._renderer.domElement);

    // Keep canvas size in sync with window
    window.addEventListener('resize', () => this._onResize());
  }

  // Called by the game loop every frame
  render(scene, camera) {
    this._renderer.render(scene, camera);
  }

  _onResize() {
    this._renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // Expose the raw renderer for cases where other systems need it
  // (e.g. post-processing). Prefixed with _ convention to signal
  // "use the public API when possible".
  get instance() {
    return this._renderer;
  }
}