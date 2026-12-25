// Every colour on the site, page and 3D scene alike. Change `ACTIVE` to switch.
type Sky = { sky: string; horizon: string; glow: string; shade: string; sun: string; ambient: string };

export interface Palette {
  ink: string; soft: string; mid: string; pale: string; strong: string; bright: string;
  accent: string; accentPale: string; night: string;
  /** Blocks: legacy, legacy in shade, migrated, terrain from low to high. */
  legacy: [string, string]; fresh: string; land: [string, string];
  /** Morning, late morning, golden hour, night, sunrise. */
  hours: [Sky, Sky, Sky, Sky, Sky];
  lamp: string;
}

const coral: Palette = {
  ink: '#17181c', soft: '#5b5d67', mid: '#cdd0d8', pale: '#eff0f3', strong: '#444854', bright: '#868b99',
  accent: '#ff6f5b', accentPale: '#ffd8cf', night: '#15161a',
  legacy: ['#3b3f4a', '#2a2d36'], fresh: '#fbfbfd', land: ['#4b505e', '#a2a7b5'],
  hours: [
    { sky: '#b4bac7', horizon: '#eceef2', glow: '#fff4f0', shade: '#a9afbc', sun: '#fff1e8', ambient: '#c9ceda' },
    { sky: '#cdd2dc', horizon: '#f5f6f8', glow: '#ffffff', shade: '#b9bec9', sun: '#fffaf5', ambient: '#cfd4de' },
    { sky: '#ff6f5b', horizon: '#ffb5a6', glow: '#ffdcd3', shade: '#d96a58', sun: '#fff0ea', ambient: '#ffc0b2' },
    { sky: '#0c0d10', horizon: '#272a33', glow: '#3a3e4a', shade: '#16181d', sun: '#c5cfe6', ambient: '#6a7285' },
    { sky: '#b9bfcb', horizon: '#f0f1f4', glow: '#ffeee9', shade: '#b5bac6', sun: '#fff3ec', ambient: '#ffc9bd' },
  ],
  lamp: '#ff7d62',
};

const copper: Palette = {
  ink: '#0d2b2a', soft: '#46625f', mid: '#94c2b7', pale: '#e2efeb', strong: '#1f5f5a', bright: '#4f9a8f',
  accent: '#ec8f4f', accentPale: '#f9dfc8', night: '#0a2423',
  legacy: ['#1f5853', '#123f3c'], fresh: '#f8fcfa', land: ['#256660', '#86b8ae'],
  hours: [
    { sky: '#62a599', horizon: '#dbece7', glow: '#fff1df', shade: '#8dbab0', sun: '#fff0d8', ambient: '#b3d8cf' },
    { sky: '#86bdb2', horizon: '#ebf5f2', glow: '#ffffff', shade: '#a0c8bf', sun: '#fff9ee', ambient: '#c0ded7' },
    { sky: '#e5813d', horizon: '#f7c59b', glow: '#fde4cb', shade: '#c47a42', sun: '#fff0dd', ambient: '#f8c79c' },
    { sky: '#051615', horizon: '#15413e', glow: '#1f5f5a', shade: '#0a2826', sun: '#a9e0d5', ambient: '#3f8078' },
    { sky: '#62a599', horizon: '#e2f0ec', glow: '#ffeedb', shade: '#98c2b9', sun: '#fff1dc', ambient: '#f8cfa8' },
  ],
  lamp: '#ff9a50',
};

const violet: Palette = {
  ink: '#221a3d', soft: '#5d5478', mid: '#b9acee', pale: '#ece8fb', strong: '#5542a8', bright: '#8573db',
  accent: '#ff9f7c', accentPale: '#ffdfd1', night: '#1a1333',
  legacy: ['#46378a', '#32266b'], fresh: '#fcfbff', land: ['#4b3c93', '#a598e0'],
  hours: [
    { sky: '#8f7de0', horizon: '#e5dffa', glow: '#ffeade', shade: '#a99ddb', sun: '#fff0e2', ambient: '#c9bff2' },
    { sky: '#ada0ea', horizon: '#f1eefc', glow: '#ffffff', shade: '#b9b0e2', sun: '#fff9f3', ambient: '#d0c8f4' },
    { sky: '#ff8f68', horizon: '#ffcfba', glow: '#ffe7dc', shade: '#dd8668', sun: '#fff1e8', ambient: '#ffcab4' },
    { sky: '#0e0920', horizon: '#33266a', glow: '#4a3994', shade: '#1b1340', sun: '#c2b6ff', ambient: '#6555b5' },
    { sky: '#8f7de0', horizon: '#ebe6fc', glow: '#ffe9dd', shade: '#b0a5e0', sun: '#fff1e6', ambient: '#ffd0bb' },
  ],
  lamp: '#ff9468',
};

export const palettes = { coral, copper, violet };
export const ACTIVE: keyof typeof palettes = 'coral';
export const palette = palettes[(import.meta.env.PUBLIC_PALETTE as keyof typeof palettes) || ACTIVE];

const cssName = (k: string) => `--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
export const cssVars = `:root{${Object.entries(palette).filter(([, v]) => typeof v === 'string').map(([k, v]) => `${cssName(k)}:${v}`).join(';')}}`;
