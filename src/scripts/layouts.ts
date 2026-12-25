// Where each of the 4,600 blocks sits in every chapter of the page.
// One block stands for one of the ~4,600 classes moved off Axis2 / Java 8.

import { palette } from '../palettes';

export const N = 4600;

export interface Layout {
  pos: Float32Array; // x, y, z
  col: Float32Array; // linear rgb
  ang: Float32Array; // rotation around the block's own random axis
  /** 0..1 height inside its tower; only the coverage chapter uses it. */
  level: Float32Array;
}

export const linear = (hex: string): [number, number, number] =>
  [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2) as [number, number, number];

const INK = linear(palette.legacy[0]);
const INK_DEEP = linear(palette.legacy[1]);
const SALT = linear(palette.fresh);
const SUN = linear(palette.accent);
const SEA = linear(palette.land[0]);
const SHORE = linear(palette.land[1]);

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const SUN_PALE = mix(SUN, SALT, 0.3);

type Block = { p: number[]; c: number[]; a?: number; l?: number };

// Sorting every layout by x keeps neighbours together between chapters, so the
// mass flows from one shape to the next instead of exploding.
function pack(blocks: Block[]): Layout {
  blocks.sort((a, b) => a.p[0] - b.p[0] || a.p[2] - b.p[2] || a.p[1] - b.p[1]);
  const out: Layout = {
    pos: new Float32Array(N * 3),
    col: new Float32Array(N * 3),
    ang: new Float32Array(N),
    level: new Float32Array(N),
  };
  blocks.forEach((b, i) => {
    out.pos.set(b.p, i * 3);
    out.col.set(b.c, i * 3);
    out.ang[i] = b.a ?? 0;
    out.level[i] = b.l ?? 0;
  });
  return out;
}

/** The legacy monolith, with its first blocks already on their way out. */
function monolith(): Layout {
  const rnd = random(7);
  const blocks: Block[] = [];
  for (let y = 0; y < 23; y++)
    for (let x = 0; x < 20; x++)
      for (let z = 0; z < 10; z++) {
        const p = [(x - 9.5) * 1.03, 0.5 + y * 1.03, (z - 4.5) * 1.03];
        const edge = (x / 19) * 0.5 + (y / 22) * 0.62 + (rnd() - 0.5) * 0.22;
        const out = Math.max(0, edge - 0.86);
        const c = mix(INK_DEEP, INK, rnd());
        if (out > 0) {
          const d = 1 + out * 46 * (0.45 + rnd());
          p[0] += d * (0.75 + rnd() * 0.4);
          p[1] += d * (0.32 + rnd() * 0.5);
          p[2] += (rnd() - 0.35) * d * 0.9;
          blocks.push({ p, c: rnd() < 0.42 ? SUN : SALT, a: (rnd() - 0.5) * Math.min(d, 7) * 0.7 });
        } else blocks.push({ p, c });
      }
  return pack(blocks);
}

/** Seven repositories. */
function repositories(): Layout {
  const rnd = random(11);
  const blocks: Block[] = [];
  for (let i = 0; i < N; i++) {
    const g = i % 7;
    const k = Math.floor(i / 7);
    const a = (g / 6) * Math.PI * 2 + 0.3;
    const r = g === 6 ? 0 : 14.5;
    const x = k % 9;
    const z = Math.floor(k / 9) % 9;
    const y = Math.floor(k / 81);
    // The last few of each repository are still coming down.
    const landing = y === 8;
    blocks.push({
      p: landing
        ? [Math.cos(a) * r + ((x % 3) - 1) * 2.1, 11 + rnd() * 4, Math.sin(a) * r + (Math.floor(x / 3) - 1) * 2.1]
        : [Math.cos(a) * r + (x - 4) * 1.03, 0.5 + y * 1.03, Math.sin(a) * r + (z - 4) * 1.03],
      a: landing ? (rnd() - 0.5) * 2 : 0,
      c: y >= 7 ? (rnd() < 0.8 ? SUN : SUN_PALE) : mix(SALT, SHORE, rnd() * 0.16),
    });
  }
  return pack(blocks);
}

/** 48 APIs as towers. Colour is decided live, from the coverage figure. */
function towers(): Layout {
  const blocks: Block[] = [];
  for (let i = 0; i < N; i++) {
    const t = i % 48;
    const k = Math.floor(i / 48);
    const y = Math.floor(k / 4);
    blocks.push({
      p: [((t % 8) - 3.5) * 4.4 + (k % 2), 0.5 + y * 1.0, (Math.floor(t / 8) - 2.5) * 4.4 + (Math.floor(k / 2) % 2)],
      c: INK,
      l: (y + 0.5) / 24,
    });
  }
  return pack(blocks);
}

/** Voxel terrain, after three-voxel-engine and EFENGINE. */
function terrain(): Layout {
  const rnd = random(23);
  const blocks: Block[] = [];
  for (let x = 0; x < 100; x++)
    for (let z = 0; z < 46; z++) {
      const u = x - 49.5;
      const w = z - 22.5;
      const hill =
        5.4 * Math.sin(u * 0.105 + 1.2) * Math.cos(w * 0.13 - 0.4) +
        2.4 * Math.sin(u * 0.21 - w * 0.17) +
        1.1 * Math.sin(u * 0.43 + w * 0.39 + 2);
      const h = Math.max(0, Math.round(hill * 2) / 2);
      const c = h === 0 ? mix(SEA, INK, rnd() * 0.5) : h > 5 ? SALT : mix(SEA, SHORE, h / 5);
      blocks.push({ p: [u, 0.5 + h, w], c });
    }
  return pack(blocks);
}

/** The next morning: the same blocks, as the sun. */
function sun(): Layout {
  const rnd = random(31);
  const blocks: Block[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y);
    const ray = rnd() < 0.09 ? 1.5 + rnd() * 5 : 0;
    const R = 17.5 + ray;
    blocks.push({
      p: [Math.cos(i * golden) * r * R, 25 + y * R, Math.sin(i * golden) * r * R],
      c: ray ? SUN_PALE : mix(SUN, SUN_PALE, rnd() * 0.6),
      a: rnd() * 3,
    });
  }
  return pack(blocks);
}

export const layouts = [monolith, repositories, towers, terrain, sun];
export const coverageColors = { lit: SALT, unlit: INK_DEEP };
