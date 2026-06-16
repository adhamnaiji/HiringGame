// src/main.js

import { Renderer }         from './core/Renderer.js';
import { SceneManager }     from './core/SceneManager.js';
import { GameLoop }         from './core/GameLoop.js';

import { Track }            from './world/Track.js';
import { Markers }          from './world/Markers.js';

import { InputManager }     from './systems/InputManager.js';
import { CollisionSystem }  from './systems/CollisionSystem.js';
import { LabelProjector }   from './systems/LabelProjector.js';

import { Player }           from './entities/Player.js';
import { ObstacleManager }  from './entities/ObstacleManager.js';

import { HUD }              from './ui/HUD.js';
import { OverlayManager }   from './ui/OverlayManager.js';

import { WIN_DURATION_MS }  from './config/constants.js';

// ─────────────────────────────────────────────────────────────
//  GAME STATE
//  A simple state machine with three states:
//    'idle'    — start screen is showing, loop runs but game does not update
//    'playing' — game is active
//    'over'    — win or lose overlay is showing
// ─────────────────────────────────────────────────────────────
let state = 'idle';

// ─────────────────────────────────────────────────────────────
//  INSTANTIATE ALL SYSTEMS
//  Order matters: systems that depend on others come after them.
// ─────────────────────────────────────────────────────────────

// 1. Core rendering infrastructure
const sceneManager = new SceneManager();
const renderer     = new Renderer();

// 2. Passive world geometry (no update needed)
new Track(sceneManager.scene);
const markers = new Markers(sceneManager.scene);

// 3. Input — must exist before Player
const input = new InputManager();

// 4. Entities
const player          = new Player(sceneManager.scene, sceneManager.camera, input);
const labelContainer  = document.getElementById('labelContainer');
const obstacleManager = new ObstacleManager(sceneManager.scene, labelContainer);

// 5. Systems that act on entities
const collisionSystem = new CollisionSystem();
const labelProjector  = new LabelProjector();

// 6. UI
const hud = new HUD();
const overlays = new OverlayManager(
  /* onStart   */ () => startGame(),
  /* onRestart */ () => startGame(),
);

overlays.showStart();  // show the start screen immediately

// ─────────────────────────────────────────────────────────────
//  GAME STATE TRANSITIONS
// ─────────────────────────────────────────────────────────────

let gameStartTime = 0;

function startGame() {
  overlays.hideAll();
  input.flush();
  player.reset();
  obstacleManager.reset(performance.now());
  markers.reset();
  hud.reset();
  gameStartTime = performance.now();
  state = 'playing';
}

function handleLose(hitLabel) {
  state = 'over';
  obstacleManager.hideAllLabels();
  overlays.showLose(hitLabel);
}

function handleWin() {
  state = 'over';
  obstacleManager.hideAllLabels();
  overlays.showWin();
}

// ─────────────────────────────────────────────────────────────
//  MAIN UPDATE FUNCTION
//  Called by GameLoop every frame with (delta, now).
//  Acts as a dispatcher — each system gets its slice of work.
// ─────────────────────────────────────────────────────────────

// src/main.js — only the update() function changes
// Find this block and replace it:

function update(delta, now) {
  renderer.render(sceneManager.scene, sceneManager.camera);
  if (state !== 'playing') return;

  const elapsed = now - gameStartTime;

  // Pass delta as second argument so the AnimationMixer can advance
  player.update(now, delta);   // <-- added delta here

  obstacleManager.update(delta, now);
  labelProjector.update(obstacleManager.obstacles, sceneManager.camera);
  markers.update(delta, obstacleManager.currentSpeed);

  const hit = collisionSystem.check(player.mesh, obstacleManager.obstacles);
  if (hit) { handleLose(hit.label); return; }

  if (elapsed >= WIN_DURATION_MS) { handleWin(); return; }

  hud.update(elapsed, obstacleManager.currentSpeed);
}

// ─────────────────────────────────────────────────────────────
//  START THE LOOP
//  GameLoop calls update(delta, now) on every animation frame.
//  The loop itself never stops — only the game state changes.
// ─────────────────────────────────────────────────────────────
const loop = new GameLoop(update);
loop.start();