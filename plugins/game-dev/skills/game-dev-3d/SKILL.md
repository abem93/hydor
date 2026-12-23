---
name: game-dev-3d
description: Use when implementing a 3D level, character controller, camera or imported scene in a game.
triggers: [3d game, 3d camera, character controller, scene scale]
---

# 3D game development

Read the camera, unit scale and target device in `GAME.md`. Greybox a floor, doorway, ramp and occluding wall, then exercise movement, camera and reset before dressing the scene.

1. Use the project’s own runner. In Three.js update transforms and projection after resize. In React Three Fiber update moving objects in the frame loop. In Babylon.js attach controls to the active camera and check the scene’s handedness. For PlayCanvas check component and script initialization on the spawned entity. In Bevy verify system ordering between movement and camera follow. For Roblox Studio test spawning and replicated interactions with a server and two clients locally.
2. Import one model beside a known-size reference. Verify local versus world transforms, forward and up axes, pivot, root animation and collider extents. Orbit an embedded GLB/glTF in **Game → Assets**, inspect wireframe and play clips. Then measure dimensions and capsule fit in the engine.
3. Test obstruction by backing into a wall and orbiting beside a doorway. Check near-plane clipping, ramp contact, spawn overlap and recovery after falling out of bounds. Inspect the actor, camera and collider together. Fill `game-scene` with their observed names and properties, labeling units and coordinate space.
4. Replay the same camera route in a representative scene at target resolution. Count visible draws and triangles, record frame times, and compare them with the budgets in `GAME.md`. Use the project's build command for frameworks outside the native plugin runner.

## Pitfalls

- A nonuniformly scaled parent can turn a child collider into the wrong shape on import. Compare world extents with the engine's collision overlay.
- Mouse lock can mask a camera bug until the window loses focus. Release capture mid-turn, return to play and check that heading and input recover.
