export * from './blocks';
export * from './chunk';
export * from './controls';
export * from './dispose';
export * from './instancing';
export * from './materials';
export * from './textures';
export * from './resize';
import * as THREE from 'three';

export enum Block {
  Air = 0,
  Grass = 1,
  Dirt = 2,
  Stone = 3,
  RedFlower = 4,
  OrangeFlower = 5,
  PinkFlower = 6,
  WhiteFlower = 7,
  Gizmos = 8,
}

export type WorldConfiguration = { 
    CHUNK: number
    CAMERA_INITIAL_POSITION: THREE.Vector3
    WORLD_BASE_BLOCK: Block
    RENDERER_CONFIG: THREE.WebGLRendererParameters
};

export const WorldConfiguraton: WorldConfiguration = { 
    CHUNK: 64,
    CAMERA_INITIAL_POSITION: new THREE.Vector3(0,40, 80),
    WORLD_BASE_BLOCK: Block.Stone,
    RENDERER_CONFIG: {
        antialias: true,
        alpha: true,
        depth: true,
        powerPreference: 'high-performance'
    }
};

// CHUNK = 8 -> 8^3 = 512 voxels
// CHUNK = 16 -> 16^3 = 4096 voxels
// CHUNK = 32 -> 32^3 = 32768 voxels