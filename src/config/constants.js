// src/config/constants.js

// ── TRACK ────────────────────────────────────────────
export const LANE_X            = [-2.5, 0, 2.5];  // world-X position of each lane
export const GROUND_Y          = -0.5;             // vertical position of the ground
export const TRACK_LENGTH      = 300;              // how long the ground plane extends

// ── PLAYER ───────────────────────────────────────────
export const PLAYER_SIZE             = 0.85;       // cube edge length
export const PLAYER_LANE_LERP        = 0.18;       // lateral smoothing factor (0–1)
export const PLAYER_CAMERA_LERP      = 0.06;       // camera follow smoothing
export const PLAYER_BOB_AMPLITUDE    = 0.12;       // vertical bob height
export const PLAYER_BOB_FREQUENCY    = 0.005;      // vertical bob speed
export const LANE_CHANGE_COOLDOWN_MS = 180;        // minimum ms between lane changes

// ── OBSTACLES ────────────────────────────────────────
export const OBSTACLE_SIZE            = 1.6;       // cube edge length
export const OBSTACLE_SPAWN_Z         = -80;       // where obstacles appear
export const OBSTACLE_DESPAWN_Z       = 14;        // where they are removed
export const OBSTACLE_INITIAL_SPEED   = 8;         // world units per second
export const OBSTACLE_SPEED_INCREMENT = 1.5;       // added every SPEED_INTERVAL_MS
export const OBSTACLE_SPEED_INTERVAL  = 5000;      // ms between speed increases
export const OBSTACLE_SPIN_Y          = 0.9;       // rotation speed Y axis
export const OBSTACLE_SPIN_X          = 0.3;       // rotation speed X axis
export const SPAWN_INTERVAL_INITIAL   = 2200;      // ms between spawns at start
export const SPAWN_INTERVAL_MIN       = 700;       // fastest possible spawn interval
export const SPAWN_INTERVAL_DECREMENT = 100;       // reduction per interval step
export const SPAWN_INTERVAL_STEP      = 4000;      // ms between interval reductions

// ── LABELS ───────────────────────────────────────────
export const LABEL_OFFSET_Y = 1.6;   // how far above the cube center the label anchors

export const OBSTACLE_LABELS = [
  'HR Interview',
  'Coding Interview',
  'Q & A Session',
  'Technical Assessment',
  'Panel Interview',
  'Reference Check',
];

// Per-label accent colors (CSS string for HTML, hex int for Three.js)
export const LABEL_META = {
  'HR Interview':           { accent: '#9b59b6', hex: 0x9b59b6 },
  'Coding Interview':       { accent: '#3498db', hex: 0x3498db },
  'Q & A Session':          { accent: '#2ecc71', hex: 0x2ecc71 },
  'Technical Assessment':   { accent: '#e67e22', hex: 0xe67e22 },
  'Panel Interview':        { accent: '#e91e63', hex: 0xe91e63 },
  'Reference Check':        { accent: '#f1c40f', hex: 0xf1c40f },
};

// ── CAMERA ───────────────────────────────────────────
export const CAMERA_FOV      = 70;
export const CAMERA_NEAR     = 0.1;
export const CAMERA_FAR      = 200;
export const CAMERA_POSITION = { x: 0, y: 4, z: 10 };
export const CAMERA_LOOKAT   = { x: 0, y: 0, z: -10 };

// ── SCENE ────────────────────────────────────────────
export const SCENE_BG_COLOR  = 0x12122a;
export const FOG_NEAR        = 35;
export const FOG_FAR         = 90;

// ── LIGHTING ─────────────────────────────────────────
export const AMBIENT_COLOR      = 0xffffff;
export const AMBIENT_INTENSITY  = 0.5;
export const DIR_LIGHT_COLOR    = 0xffffff;
export const DIR_LIGHT_INTENSITY = 1.2;
export const DIR_LIGHT_POSITION = { x: 5, y: 20, z: 10 };
export const FILL_LIGHT_COLOR   = 0x4488ff;
export const FILL_LIGHT_INTENSITY = 0.3;

// ── GAME ─────────────────────────────────────────────
export const WIN_DURATION_MS = 30_000;   // 30 seconds to win
export const DELTA_CAP       = 0.1;      // max frame delta (prevents spiral of death)

// ── MARKERS ──────────────────────────────────────────
export const MARKER_COUNT   = 20;
export const MARKER_SPACING = 8;         // world units between markers