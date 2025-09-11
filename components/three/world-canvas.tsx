'use client';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

import {
  Block,
  buildInstancedChunk,
  fitRendererAndCamera,
  disposeObject,
  generateChunk,
  WorldConfiguraton,
  createPointerLockController,
  setupRenderer,
  createBlockGeometry,
  createSceneContext,
  createKeyTracker,
  updateSunFromCamera,
} from '@/lib/three';


import { PaintLayer, TerrainRelief } from '@/lib/three/surface_details';
import { idx } from '@/lib/three/chunk';

type WorldCanvasProps = { className?: string };



const CHUNK = WorldConfiguraton.CHUNK;
const TARGET = new THREE.Vector3(0, 0, 0);
const CAMERA_INITIAL_POSITION = WorldConfiguraton.CAMERA_INITIAL_POSITION;
const BASE_BLOCK = WorldConfiguraton.WORLD_BASE_BLOCK;

/**
 * Canvas Three.js que renderiza un “chunk” voxel estilo Minecraft usando InstancedMesh,
 * ahora con cámara FPS (free look) usando PointerLockControls.
 */
export const WorldCanvas: React.FC<WorldCanvasProps> = ({ className}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const canvas = canvasRef.current!;

    // --- Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      ...WorldConfiguraton.RENDERER_CONFIG
    });

    setupRenderer(renderer);

    // --- Scene bootstrap
    const { scene, camera, sun, worldGroup, loader, registry } = createSceneContext();

    // --- Materials/blocks are now registered centrally in createSceneContext()

    // --- Geometría y chunk
    const blockGeometry = createBlockGeometry();
    const voxel_grid = generateChunk(CHUNK, BASE_BLOCK);

    // Offload noise-heavy steps to API: fetch 3D caves noise and 2D surface noise
    let chunkGroup: THREE.Group | null = null;
    let disposed = false;
    const buildChunk = async () => {
      try {
        // 3D noise for caves
        const cavesScale = 0.16;
        const cavesThreshold = 0.72;
        const cavesRes = await fetch(`/api/chunk/noise?dim=3d&size=${CHUNK}&scale=${cavesScale}&seed=seed&cx=0&cy=0&cz=0`, { cache: 'force-cache' });
        const cavesBuf = await cavesRes.arrayBuffer();
        const caves = new Float32Array(cavesBuf);
        for (let x = 0; x < CHUNK; x++) {
          for (let y = 0; y < CHUNK; y++) {
            for (let z = 0; z < CHUNK; z++) {
              const i = idx(x, y, z, CHUNK);
              if (caves[i] > cavesThreshold) voxel_grid[i] = Block.Air;
            }
          }
        }

        // 2D surface heightmap
        const surfaceScale = 0.04;
        const surfaceRes = await fetch(`/api/chunk/noise?dim=2d&axes=xz&size=${CHUNK}&scale=${surfaceScale}&seed=seed&cx=0&cz=0`, { cache: 'force-cache' });
        const surfaceBuf = await surfaceRes.arrayBuffer();
        const surface = new Float32Array(surfaceBuf); // index: x + z * CHUNK
        for (let x = 0; x < CHUNK; x++) {
          for (let z = 0; z < CHUNK; z++) {
            const h = surface[x + z * CHUNK];
            const maxY = Math.floor(h * CHUNK);
            for (let y = CHUNK - 1; y > maxY; y--) {
              voxel_grid[idx(x, y, z, CHUNK)] = Block.Air;
            }
          }
        }

        // Paint layers (still client-side, light)
        PaintLayer(voxel_grid as any, CHUNK, BASE_BLOCK, Block.Grass, 2, 'xyz', 'contiguous');
        PaintLayer(voxel_grid as any, CHUNK, BASE_BLOCK, Block.Dirt, Math.random() * 4 + 1, 'xyz', 'any');

      } catch (e) {
        // Fallback to local generation if API fails
        console.log("[WorldCanvas] Error fetching noise data, falling back to local generation");
        TerrainRelief(voxel_grid, CHUNK, { scale: 0.16, threshold: 0.72, mode: '3d', fill: Block.Air });
        TerrainRelief(voxel_grid, CHUNK, { scale: 0.04, mode: 'surface' });
        PaintLayer(voxel_grid as any, CHUNK, BASE_BLOCK, Block.Grass, 2, 'xyz', 'contiguous');
        PaintLayer(voxel_grid as any, CHUNK, BASE_BLOCK, Block.Dirt, Math.random() * 4 + 1, 'xyz', 'any');
      }

      if (disposed) return;
      const built = buildInstancedChunk(voxel_grid, CHUNK, blockGeometry, registry);
      chunkGroup = built.group;
      worldGroup.add(chunkGroup);
    };

    buildChunk();


    // --- Pointer Lock Controls
    const { controls, enable } = createPointerLockController(camera, renderer);

    // Enable pointer lock on click
    canvas.addEventListener('click', enable);

    // Movement keys
    const { keys, dispose: disposeKeys } = createKeyTracker(document);

    // --- Fit + Resize
    const fit = () => fitRendererAndCamera(container, renderer, camera, TARGET, CHUNK, CAMERA_INITIAL_POSITION);
    fit();
    const onResize = () => fit();
    window.addEventListener('resize', onResize);

    let RequestFrame = 0;
    const clock = new THREE.Clock();
    const lastCamPos = new THREE.Vector3(Infinity, Infinity, Infinity);
    const MAX_DT = 0.05;
    const speed = 10;
    


    // --- Game Loop
    function updateLoop() {
      const delta = Math.min(clock.getDelta(), MAX_DT);
    
      // ---- branchless input axes (WASD + Space/Shift)
      const vx = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
      const vz = (keys['KeyS'] ? 1 : 0) - (keys['KeyW'] ? 1 : 0);
      const vy = (keys['Space'] ? 1 : 0) - (keys['ShiftLeft'] ? 1 : 0);
    
      // ---- normalize only if needed
      const lenSq = vx*vx + vy*vy + vz*vz;
      if (lenSq > 0 && controls.isLocked) {
        const scale = (speed * delta) / Math.sqrt(lenSq);
        const dx = vx * scale;
        const dy = vy * scale;
        const dz = vz * scale;
    
        // PointerLockControls expects right/forward distances
        controls.moveRight(dx);
        controls.moveForward(-dz);
        camera.position.y += dy;
      }
    
      // (Manhattan distance avoids a sqrt)
      if (lastCamPos.manhattanDistanceTo(camera.position) > 1e-4) {
        lastCamPos.copy(camera.position);
        updateSunFromCamera(sun, camera, TARGET, CHUNK * 2);
      }
    
      renderer.render(scene, camera);
      RequestFrame = window.requestAnimationFrame(updateLoop);
    }


    updateLoop();

    // --- Cleanup
    return () => {
      window.cancelAnimationFrame(RequestFrame);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('click', enable);
      disposeKeys();

      disposed = true;
      if (chunkGroup) disposeObject(chunkGroup);
      for (const mat of registry.allMaterials()) mat.dispose();

      scene.remove(worldGroup, sun);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height: '100%' }}
    >
      <canvas className="z-50" ref={canvasRef} />
    </div>
  );
};

// (helpers moved into lib/three)
