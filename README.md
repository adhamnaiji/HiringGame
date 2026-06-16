# The Job Application — 3D Endless Runner

A browser-based 3D endless runner built with **Three.js** and **WebGL**.  
No game engine. No canvas 2D. Just JavaScript, OOP architecture, and a GPU.

## Concept

You are a job applicant running forward automatically.  
Obstacle cubes come at you labeled with hiring stages:

- HR Interview
- Coding Interview
- Technical Assessment
- Panel Interview
- Q & A Session
- Reference Check

**Survive 30 seconds** without hitting any obstacle and you receive an offer.  
**Hit one** and you receive a very corporate rejection letter.

## Live Demo

https://adhamnaiji.github.io/HiringGame/

## Tech Stack

| Technology | Role |
|---|---|
| [Three.js](https://threejs.org) | 3D scene, WebGL renderer, geometry, lighting |
| WebGL | GPU-accelerated rendering via Three.js |
| GLTFLoader | Importing the player 3D character model |
| AnimationMixer | Playing the character's built-in animations |
| Box3 / AABB | Collision detection |
| Vector3.project() | 3D world position → 2D screen label positioning |
| Vite | Bundler, dev server, production build |
| Vanilla JS (ES Modules) | No framework — pure OOP class architecture |

## Architecture
src/
├── main.js                 # Orchestrator — game state machine
├── config/constants.js     # All game parameters in one place
├── core/                   # Renderer, SceneManager, GameLoop
├── world/                  # Track, Markers
├── entities/               # Player (GLTF), Obstacle, ObstacleManager
├── systems/                # InputManager, CollisionSystem, LabelProjector
└── ui/                     # HUD, OverlayManager


## Getting Started

```bash
# Clone the repository
git clone "https://github.com/adhamnaiji/HiringGame.git"
cd job-application-runner

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build