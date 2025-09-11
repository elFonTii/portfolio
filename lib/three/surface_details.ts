import { idx } from './chunk';
import { makeNoise } from './perlin';
import { Block } from '.';

type ReliefOptions = {
  scale?: number;      // how zoomed in/out the noise is
  threshold?: number;  // what noise value cuts blocks
  mode?: 'surface' | '3d' | 'reverse-surface'; // surface = heightmap, 3d = volumetric caves, reverse-surface = inverted heightmap
  fill?: Block; // what block to fill the void with
};

export function applyTerrainRelief(grid: Uint8Array, CHUNK: number, options: ReliefOptions = {}) {
  const {
    scale = 0.1,
    threshold = 0.5,
    mode = 'surface',
    fill = Block.Air,
  } = options;

  const noise = makeNoise(Math.random());

  if (mode === 'surface') {
    for (let x = 0; x < CHUNK; x++) {
      for (let z = 0; z < CHUNK; z++) {
        const heightNoise = noise(x * scale, z * scale);
        const maxY = Math.floor(heightNoise * CHUNK);
        for (let y = CHUNK - 1; y > maxY; y--) {
          grid[idx(x, y, z, CHUNK)] = fill;
        }
      }
    }
  }

  if (mode === 'reverse-surface') {
    for (let x = 0; x < CHUNK; x++) {
      for (let z = 0; z < CHUNK; z++) {
        const heightNoise = noise(x * scale, z * scale);
        const minY = Math.floor(heightNoise * CHUNK);
        for (let y = 0; y < minY; y++) {
          grid[idx(x, y, z, CHUNK)] = fill;
        }
      }
    }
  }


  if (mode === '3d') {
    for (let x = 0; x < CHUNK; x++) {
      for (let y = 0; y < CHUNK; y++) {
        for (let z = 0; z < CHUNK; z++) {
          const n = noise(x * scale, y * scale, z * scale);
          if (n > threshold) {
            grid[idx(x, y, z, CHUNK)] = fill;
          }
        }
      }
    }
  }
}

/**
 * Replace the top N solid blocks in each (x,z) column of a flat voxel buffer.
 *
 * @param voxels Flat array of block ids (e.g., Uint16Array)
 * @param size   Chunk size (width = height = depth = size)
 * @param from   Block id to match, or null to ignore type
 * @param to     Block id to write
 * @param depth  How many blocks from the top to replace (default 3)
 * @param layout Memory layout of the flat array: 'xzy' or 'xyz' (default 'xzy')
 * @param mode   'contiguous' -> replace while blocks == from (default)
 *               'any'        -> replace top `depth` solids (optionally filtered by `from`)
 */
export function paintTopSurfaceFlatN(
  voxels: Uint16Array | number[],
  size: number,
  from: Block | null,
  to: Block,
  depth = 3,
  layout: 'xzy' | 'xyz' = 'xzy',
  mode: 'contiguous' | 'any' = 'contiguous'
) {
  const idx_xzy = (x: number, y: number, z: number) => x + z * size + y * size * size;
  const idx_xyz = (x: number, y: number, z: number) => x + y * size + z * size * size;
  const IDX = layout === 'xzy' ? idx_xzy : idx_xyz;

  const isEmpty = (v: any) => v === 0 || v === Block.Air || v == null;
  const matches = (v: any) => (from == null ? true : v === from);

  for (let x = 0; x < size; x++) {
    for (let z = 0; z < size; z++) {
      // 1) find the top-most solid voxel in this (x,z) column
      let y = size - 1;
      while (y >= 0 && isEmpty(voxels[IDX(x, y, z)])) y--;
      if (y < 0) continue; // column is empty

      // 2) replace up to `depth` blocks downward from that top
      let replaced = 0;
      while (y >= 0 && replaced < depth) {
        const i = IDX(x, y, z);
        const b = voxels[i];

        if (isEmpty(b)) break; // shouldn't happen unless there are cavities right at the top

        if (mode === 'contiguous') {
          if (!matches(b)) break;        // stop on first non-matching block
          voxels[i] = to;                // replace and continue
          replaced++;
          y--;
        } else {
          // mode === 'any'
          if (matches(b)) {
            voxels[i] = to;              // replace if it matches (or from == null)
            replaced++;
          }
          y--;                            // always step down in 'any' mode
        }
      }
    }
  }
}

type DetailRule = {
  block: Block;          // block id to place (e.g., Block.FlowerRed)
  weight?: number;       // relative chance (default 1)
  height?: number;       // how many vertical blocks the detail occupies (default 1)
  yOffset?: number;      // vertical offset from surface (default 1: just above)
};

type DetailOpts = {
  layout?: 'xzy' | 'xyz';
  seed?: number;         // deterministic RNG seed
  density?: number;      // 0..1 chance a column spawns a detail (default 0.18)
  spacing?: number;      // Manhattan spacing in (x,z), default 2
  air?: Block;           // id used for Air/empty (default Block.Air or 0)
  // Only place on these surface block ids (e.g., your “top” material)
  surfaceSet?: Block[];  // default: any solid is fine
};

export function addRandomSurfaceDetailsFlat(
  voxels: Uint16Array | number[],
  size: number,
  rules: DetailRule[],
  {
    layout = 'xzy',
    seed = 1337,
    density = 0.18,
    spacing = 2,
    air = (Block as any).Air ?? 0,
    surfaceSet
  }: DetailOpts = {}
) {
  const idx_xzy = (x:number,y:number,z:number) => x + z*size + y*size*size;
  const idx_xyz = (x:number,y:number,z:number) => x + y*size + z*size*size;
  const IDX = layout === 'xzy' ? idx_xzy : idx_xyz;

  const isEmpty = (v:any) => v === air || v == null;
  const isSurfaceOk = surfaceSet
    ? (v:any) => surfaceSet!.includes(v)
    : (v:any) => !isEmpty(v);

  // --- deterministic hash-based RNG per (x,z)
  const hash32 = (x:number, z:number, s:number) => {
    let h = (x|0) * 374761393 ^ (z|0) * 668265263 ^ (s|0) * 1442695041;
    h = (h ^ (h >>> 13)) | 0;
    h = Math.imul(h, 1274126177) | 0;
    h = (h ^ (h >>> 16)) >>> 0;
    return h / 4294967296; // 0..1
  };

  // weighted picker (deterministic with r in 0..1)
  const totalW = rules.reduce((a,r)=> a + (r.weight ?? 1), 0);
  const pickRule = (r01:number) => {
    let acc = 0;
    for (const r of rules) {
      acc += (r.weight ?? 1) / totalW;
      if (r01 <= acc) return r;
    }
    return rules[rules.length - 1];
  };

  // simple occupancy to enforce spacing
  const placed = new Uint8Array(size * size);
  const idx2 = (x:number,z:number) => x + z*size;

  for (let x = 0; x < size; x++) {
    for (let z = 0; z < size; z++) {
      // blue-noise-ish thinning
      const r0 = hash32(x, z, seed);
      if (r0 > density) continue;

      // find surface y (top-most solid) with empty above
      let y = size - 1;
      while (y >= 0 && isEmpty(voxels[IDX(x, y, z)])) y--;
      if (y < 0) continue;                          // empty column
      if (!isSurfaceOk(voxels[IDX(x, y, z)])) continue;
      if (y + 1 >= size || !isEmpty(voxels[IDX(x, y + 1, z)])) continue;

      // spacing check (Manhattan radius)
      let blocked = false;
      for (let dz = -spacing; dz <= spacing && !blocked; dz++) {
        const zz = z + dz;
        if (zz < 0 || zz >= size) continue;
        const span = spacing - Math.abs(dz);
        for (let dx = -span; dx <= span; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= size) continue;
          if (placed[idx2(xx, zz)]) { blocked = true; break; }
        }
      }
      if (blocked) continue;

      // pick which detail to place
      const ruleRand = hash32(x, z, seed ^ 0x9E3779B9);
      const rule = pickRule(ruleRand);
      const height = Math.max(1, rule.height ?? 1);
      const y0 = y + (rule.yOffset ?? 1);

      // fit + emptiness for tall details
      if (y0 + height - 1 >= size) continue;
      let allEmpty = true;
      for (let k = 0; k < height; k++) {
        if (!isEmpty(voxels[IDX(x, y0 + k, z)])) { allEmpty = false; break; }
      }
      if (!allEmpty) continue;

      // place the stack
      for (let k = 0; k < height; k++) {
        voxels[IDX(x, y0 + k, z)] = rule.block;
      }
      placed[idx2(x, z)] = 1;
    }
  }
}