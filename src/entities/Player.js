// src/entities/Player.js

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  LANE_X,
  PLAYER_SIZE,
  PLAYER_LANE_LERP,
  PLAYER_CAMERA_LERP,
  PLAYER_BOB_AMPLITUDE,
  PLAYER_BOB_FREQUENCY,
  LANE_CHANGE_COOLDOWN_MS,
} from '../config/constants.js';

export class Player {
  /**
   * @param {THREE.Scene}   scene
   * @param {THREE.Camera}  camera
   * @param {InputManager}  input
   */
  constructor(scene, camera, input) {
    this._scene      = scene;
    this._camera     = camera;
    this._input      = input;
    this._currentLane = 1;
    this._lastChange  = 0;

    // ── COLLISION PROXY ──────────────────────────────────
    // This invisible box is always present from frame 1.
    // CollisionSystem uses this mesh — never the visual model.
    // Sized to match the approximate bounds of the character.
    this._collisionMesh = this._buildCollisionMesh();
    scene.add(this._collisionMesh);

    // ── VISUAL MODEL ─────────────────────────────────────
    // The GLTF model is attached as a child of _collisionMesh
    // so it inherits all position / rotation automatically.
    this._modelRoot  = null;   // set when GLTF finishes loading
    this._mixer      = null;   // AnimationMixer — null if no animations
    this._loadModel('public/models/player.glb');

    // ── LOADING INDICATOR ────────────────────────────────
    // While the model loads, show a simple visible placeholder
    // so the player is not staring at an empty lane.
    this._placeholder = this._buildPlaceholder();
    this._collisionMesh.add(this._placeholder);
  }

  // ─────────────────────────────────────────────────────
  //  BUILD HELPERS
  // ─────────────────────────────────────────────────────

  _buildCollisionMesh() {
    // Invisible box — exact same size as the original player cube.
    // CollisionSystem does AABB against this mesh.
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(PLAYER_SIZE, PLAYER_SIZE * 2, PLAYER_SIZE),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    mesh.position.set(LANE_X[1], 0, 0);
    return mesh;
  }

  _buildPlaceholder() {
    // Simple wireframe cube shown while the real model loads.
    // Removed automatically once the GLTF is ready.
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(PLAYER_SIZE, PLAYER_SIZE * 2, PLAYER_SIZE),
      new THREE.MeshLambertMaterial({
        color: 0x00aecd,
        wireframe: true,
      }),
    );
    // Offset so the bottom of the character sits on the ground
    mesh.position.y = PLAYER_SIZE;
    return mesh;
  }

  // ─────────────────────────────────────────────────────
  //  GLTF LOADER
  // ─────────────────────────────────────────────────────

  _loadModel(url) {
    const loader = new GLTFLoader();

    loader.load(
      url,

      // ── onLoad ───────────────────────────────────────
      (gltf) => {
        this._onModelLoaded(gltf);
      },

      // ── onProgress ───────────────────────────────────
      (xhr) => {
        const pct = Math.round((xhr.loaded / xhr.total) * 100);
        console.log(`[Player] Model loading: ${pct}%`);
      },

      // ── onError ──────────────────────────────────────
      (error) => {
        console.error('[Player] Failed to load model:', error);
        // Keep the placeholder visible so the game is still playable
        this._placeholder.material.wireframe = false;
        this._placeholder.material.color.set(0xe50051);
      },
    );
  }

  _onModelLoaded(gltf) {
    this._modelRoot = gltf.scene;

    // ── SCALE ────────────────────────────────────────────
    // Most downloaded models are either huge or tiny.
    // We normalise the model height to match PLAYER_SIZE * 2
    // (the height of the collision box) automatically.
    this._normaliseScale(this._modelRoot, PLAYER_SIZE * 2);

    // ── POSITION WITHIN PARENT ───────────────────────────
    // The collision mesh sits with its center at y=0.
    // We want the character's feet on the ground, so
    // offset the model upward by half its normalised height.
    this._modelRoot.position.set(0, PLAYER_SIZE, 0);

    // ── SHADOWS ──────────────────────────────────────────
    this._modelRoot.traverse(child => {
      if (child.isMesh) {
        child.castShadow    = true;
        child.receiveShadow = false;
      }
    });

    // ── ANIMATIONS ───────────────────────────────────────
    if (gltf.animations && gltf.animations.length > 0) {
      this._mixer = new THREE.AnimationMixer(this._modelRoot);
      this._playAnimation(gltf.animations);
    }

    // ── SWAP PLACEHOLDER ─────────────────────────────────
    // Remove the wireframe placeholder and add the real model
    this._collisionMesh.remove(this._placeholder);
    this._collisionMesh.add(this._modelRoot);

    console.log('[Player] Model loaded successfully.');
  }

  // ─────────────────────────────────────────────────────
  //  ANIMATION HELPERS
  // ─────────────────────────────────────────────────────

  _playAnimation(animations) {
    // Priority list — we look for a run/walk animation first.
    // Falls back to the first available animation if none match.
    const preferred = ['run', 'Run', 'walk', 'Walk', 'idle', 'Idle'];
    let clip = null;

    for (const name of preferred) {
      clip = THREE.AnimationClip.findByName(animations, name);
      if (clip) break;
    }

    // If none of the preferred names matched, just use the first clip
    if (!clip) clip = animations[0];

    const action = this._mixer.clipAction(clip);
    action.play();

    console.log(`[Player] Playing animation: "${clip.name}"`);
  }

  // Switch to a named animation (e.g. call this on lane change if you want a dodge anim)
  _switchAnimation(name) {
    if (!this._mixer || !this._modelRoot) return;
    const clip = THREE.AnimationClip.findByName(
      this._mixer._root.animations || [],
      name,
    );
    if (!clip) return;
    this._mixer.stopAllAction();
    this._mixer.clipAction(clip).play();
  }

  // ─────────────────────────────────────────────────────
  //  SCALE NORMALISATION
  //  Automatically scale the model so its bounding box
  //  height matches targetHeight world units.
  // ─────────────────────────────────────────────────────

  _normaliseScale(model, targetHeight) {
    const box    = new THREE.Box3().setFromObject(model);
    const size   = new THREE.Vector3();
    box.getSize(size);

    // Avoid division by zero if the model has no geometry
    if (size.y === 0) return;

    const scaleFactor = targetHeight / size.y;
    model.scale.setScalar(scaleFactor);
  }

  // ─────────────────────────────────────────────────────
  //  UPDATE — called every frame by main.js
  // ─────────────────────────────────────────────────────

  /**
   * @param {number} now     performance.now() timestamp
   * @param {number} delta   seconds since last frame
   */
  update(now, delta) {
    this._handleInput(now);
    this._applyMovement(now);
    this._followCamera();

    // Advance animation mixer if the model has animations
    if (this._mixer) {
      this._mixer.update(delta);
    }
  }

  // ─────────────────────────────────────────────────────
  //  MOVEMENT
  // ─────────────────────────────────────────────────────

  _handleInput(now) {
    const cooldownElapsed = now - this._lastChange > LANE_CHANGE_COOLDOWN_MS;
    if (!cooldownElapsed) return;

    if (this._input.isDown('ArrowLeft', 'a', 'A')) {
      this._currentLane = Math.max(0, this._currentLane - 1);
      this._lastChange  = now;
    } else if (this._input.isDown('ArrowRight', 'd', 'D')) {
      this._currentLane = Math.min(2, this._currentLane + 1);
      this._lastChange  = now;
    }
  }

  _applyMovement(now) {
    const targetX = LANE_X[this._currentLane];

    // Smooth lateral movement
    this._collisionMesh.position.x +=
      (targetX - this._collisionMesh.position.x) * PLAYER_LANE_LERP;

    // Vertical bob on the collision mesh (model inherits it)
    this._collisionMesh.position.y =
      Math.sin(now * PLAYER_BOB_FREQUENCY) * PLAYER_BOB_AMPLITUDE;

    // Lean into the direction of movement
    const tilt = (targetX - this._collisionMesh.position.x) * 0.4;
    this._collisionMesh.rotation.z +=
      (tilt - this._collisionMesh.rotation.z) * 0.1;

    // Rotate the visual model to face forward (down -Z)
    // Most downloaded models face +Z by default — flip 180°
    if (this._modelRoot) {
      this._modelRoot.rotation.y = Math.PI;
    }
  }

  _followCamera() {
    this._camera.position.x +=
      (this._collisionMesh.position.x - this._camera.position.x) * PLAYER_CAMERA_LERP;
  }

  // ─────────────────────────────────────────────────────
  //  PUBLIC API
  // ─────────────────────────────────────────────────────

  // CollisionSystem reads this — it is always the invisible box, never the visual model
  get mesh() { return this._collisionMesh; }

  get position() { return this._collisionMesh.position; }

  reset() {
    this._currentLane = 1;
    this._lastChange  = 0;
    this._collisionMesh.position.set(LANE_X[1], 0, 0);
    this._collisionMesh.rotation.set(0, 0, 0);
    this._camera.position.set(0, 4, 10);
  }
}