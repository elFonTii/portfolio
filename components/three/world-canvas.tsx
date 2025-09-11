'use client';
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

import {
  Block,
  BlockRegistry,
  buildInstancedChunk,
  fitRendererAndCamera,
  disposeObject,
  createStandardMaterial,
  generateChunk,
  WorldConfiguraton,
  createPointerLockController
} from '@/lib/three';


import { applyTerrainRelief, paintTopSurfaceFlatN } from '@/lib/three/surface_details';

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

    setupRenderer({ renderer });

    // --- Setup inicial
    const context = setupInitialScene();
    const { scene, camera, sun, worldGroup, loader, registry } = context;

    // --- Materiales
    const grassMat = createStandardMaterial('/grass.jpg', loader);
    const dirtMat = createStandardMaterial('/dirt.png', loader);
    const stoneMat = createStandardMaterial('/stone.png', loader);
    const redFlowerMat = createStandardMaterial('/flower_red.png', loader, { side: THREE.DoubleSide, transparent: true });
    const orangeFlowerMat = createStandardMaterial('/flower_orange.png', loader, { side: THREE.DoubleSide, transparent: true });
    const pinkFlowerMat = createStandardMaterial('/flower_pink.png', loader, { side: THREE.DoubleSide, transparent: true });
    const whiteFlowerMat = createStandardMaterial('/flower_white.png', loader, { side: THREE.DoubleSide, transparent: true });

    const gizmoMat = createStandardMaterial('#003A4A', loader, {
      opacity: 0.1,
      depthWrite: false,
      depthTest: true,
      blending: THREE.LessDepth,
      side: THREE.FrontSide,
      transparent: true
    });

    const registerMaterial = (block: Block, name: string, material: THREE.Material) => registry.register({ type: block, name, material });
    registerMaterial(Block.Grass, 'Grass', grassMat);
    registerMaterial(Block.Dirt, 'Dirt', dirtMat);
    registerMaterial(Block.Stone, 'Stone', stoneMat);
    registerMaterial(Block.RedFlower, 'Red Flower', redFlowerMat);
    registerMaterial(Block.OrangeFlower, 'Orange Flower', orangeFlowerMat);
    registerMaterial(Block.PinkFlower, 'Pink Flower', pinkFlowerMat);
    registerMaterial(Block.WhiteFlower, 'White Flower', whiteFlowerMat);
    registerMaterial(Block.Gizmos, 'Gizmos', gizmoMat);

    // --- Geometría y chunk
    const blockGeometry = setupBlockGeometry();
    const voxel_grid = generateChunk(CHUNK, BASE_BLOCK);
    applyTerrainRelief(voxel_grid, CHUNK, { scale: 0.15, threshold: 0.75, mode: '3d', fill: Block.Air });
    applyTerrainRelief(voxel_grid, CHUNK, { scale: 0.04, mode: 'surface' });


    // paintTopSurfaceFlatN(voxel_grid as any, CHUNK, Block.Dirt, Block.Grass);
    paintTopSurfaceFlatN(voxel_grid as any, CHUNK, BASE_BLOCK, Block.Grass, 2, 'xyz', 'contiguous');
    paintTopSurfaceFlatN(voxel_grid as any, CHUNK, BASE_BLOCK, Block.Dirt, Math.random() * 4 + 1, 'xyz', 'any');



    const { group: chunkGroup } = buildInstancedChunk(voxel_grid, CHUNK, blockGeometry, registry);
    worldGroup.add(chunkGroup);


    // --- Pointer Lock Controls
    const { controls, enable } = createPointerLockController(camera, renderer);

    // Enable pointer lock on click
    canvas.addEventListener('click', enable);

    // Movement keys
    const keys: Record<string, boolean> = {};
    document.addEventListener('keydown', (e) => (keys[e.code] = true));
    document.addEventListener('keyup', (e) => (keys[e.code] = false));

    // --- Fit + Resize
    const fit = () => fitRendererAndCamera(container, renderer, camera, TARGET, CHUNK, CAMERA_INITIAL_POSITION);
    fit();
    const onResize = () => fit();
    window.addEventListener('resize', onResize);

    let RequestFrame = 0;
    const clock = new THREE.Clock();
    const tmpSunDir = new THREE.Vector3();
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
    
      // (manhattan distance avoids a sqrt)
      if (lastCamPos.manhattanDistanceTo(camera.position) > 1e-4) {
        lastCamPos.copy(camera.position);
        tmpSunDir.copy(camera.position).sub(TARGET).normalize()
          .multiplyScalar(CHUNK * 2).add(TARGET);
    
        sun.position.copy(tmpSunDir);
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

      disposeObject(chunkGroup);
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

// --- Helpers
const setupBlockGeometry = () => new THREE.BoxGeometry(1, 1, 1);

const setupInitialScene = () => {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2("#666157", 0.01);

  const loader = new THREE.TextureLoader();
  const registry = new BlockRegistry();

  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);

  const worldGroup = new THREE.Group();

  const sun = new THREE.DirectionalLight(0xffffff, 1.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;

  // const gridHelper = new THREE.GridHelper(CHUNK, CHUNK);
  // const axesHelper = new THREE.AxesHelper(5);
  const sceneTarget = new THREE.Object3D();
  const hemi = new THREE.HemisphereLight(0xdfefff, 0x3f2e21, 0.35);
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);

  sceneTarget.position.set(TARGET.x, TARGET.y, TARGET.z);

  // scene.add(axesHelper);
  // scene.add(gridHelper);
  scene.add(sceneTarget);
  scene.add(sun);
  scene.add(sun.target);
  scene.add(worldGroup);
  scene.add(hemi);
  scene.add(ambientLight);

  const d = 60; const cam = sun.shadow.camera;
  cam.left = -d; cam.right = d; cam.top = d; cam.bottom = -d; cam.near = 1; cam.far = 600; cam.updateProjectionMatrix();
  scene.add(sun);
  scene.add(sun.target);



  return { scene, camera, sun, worldGroup, loader, registry };
};

const setupRenderer = ({ renderer }: { renderer: THREE.WebGLRenderer }) => {
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.7;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
};
