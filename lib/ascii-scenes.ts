import { asciiMotionConfig } from './ascii-motion';

export type SceneKey = 'torus' | 'arch-linux' | 'layered-structure' | 'computational-network' | 'coffee' | 'java' | 'spring-boot' | 'docker' | 'server-rack';
export type ChapterKey = 'home' | 'about' | 'engineering' | 'projects' | 'contact';

export interface ScenePoint { x: number; y: number; z: number; nx: number; ny: number; nz: number; u?: number; v?: number; phase?: number; steam?: boolean; accent?: boolean }
export interface SceneMotion { rotationX: number; rotationY: number; rollAmplitude: number; rollFrequency: number; deformation: 'torus' | 'steam' | 'pulse' | 'flow' | 'none' }
export interface SceneDefinition { key: SceneKey; motion: SceneMotion; create: () => ScenePoint[] }

const SAMPLE_COUNT = 72 * 32;
const face = (x: number, y: number, z: number, nx: number, ny: number, nz: number, extra: Partial<ScenePoint> = {}): ScenePoint => ({ x, y, z, nx, ny, nz, ...extra });
const fract = (n: number) => n - Math.floor(n);

function torus(): ScenePoint[] {
  const result: ScenePoint[] = [];
  for (let i = 0; i < 72; i++) for (let j = 0; j < 32; j++) {
    const u = i / 72 * Math.PI * 2, v = j / 32 * Math.PI * 2, radius = .76 + .34 * Math.cos(v);
    result.push(face(radius * Math.cos(u), .34 * Math.sin(v), radius * Math.sin(u), Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u), { u, v }));
  }
  return result;
}

function archLinux(): ScenePoint[] {
  const samples: ScenePoint[] = [];
  for (let row = 0; row < 48; row++) for (let column = 0; column < 48; column++) {
    const y = -.88 + row / 47 * 1.76, x = -.88 + column / 47 * 1.76, height = (y + .88) / 1.76;
    const outer = .82 * (1 - height);
    const inner = y > -.5 ? .31 * Math.max(0, 1 - (y + .5) / 1.35) : 0;
    if (Math.abs(x) <= outer && !(inner > 0 && Math.abs(x) < inner)) {
      const z = .08 * Math.sin(x * 3 + y * 2);
      samples.push(face(x, y, z, -.02 * Math.cos(x * 3 + y * 2), -.02 * Math.cos(x * 3 + y * 2), 1, { phase: x * 3 + y * 2 }));
    }
  }
  return repeatTo(samples, SAMPLE_COUNT);
}

type Box = { cx: number; cy: number; cz: number; sx: number; sy: number; sz: number };
function boxCloud(boxes: Box[]): ScenePoint[] {
  return Array.from({ length: SAMPLE_COUNT }, (_, i) => {
    const box = boxes[i % boxes.length];
    const n = Math.floor(i / boxes.length), f = n % 6, u = fract(n * .61803398875), v = fract(n * .7548776662);
    const a = (u - .5), b = (v - .5);
    const { cx, cy, cz, sx, sy, sz } = box;
    switch (f) {
      case 0: return face(cx + a * sx, cy + b * sy, cz + sz / 2, 0, 0, 1);
      case 1: return face(cx + a * sx, cy + b * sy, cz - sz / 2, 0, 0, -1);
      case 2: return face(cx + sx / 2, cy + a * sy, cz + b * sz, 1, 0, 0);
      case 3: return face(cx - sx / 2, cy + a * sy, cz + b * sz, -1, 0, 0);
      case 4: return face(cx + a * sx, cy + sy / 2, cz + b * sz, 0, 1, 0);
      default: return face(cx + a * sx, cy - sy / 2, cz + b * sz, 0, -1, 0);
    }
  });
}

function sphere(network = false): ScenePoint[] {
  return Array.from({ length: SAMPLE_COUNT }, (_, i) => {
    const u = i / SAMPLE_COUNT * Math.PI * (3 - Math.sqrt(5));
    const y = 1 - 2 * (i + .5) / SAMPLE_COUNT, r = Math.sqrt(1 - y * y);
    const x = Math.cos(u) * r, z = Math.sin(u) * r;
    return face(x * .82, y * .82, z * .82, x, y, z, { accent: network && i % 131 < 3 });
  });
}

function coffee(): ScenePoint[] {
  return Array.from({ length: SAMPLE_COUNT }, (_, i) => {
    if (i < 1280) {
      const u = i / 1280 * Math.PI * 2, t = Math.floor(i / 72) / 18;
      const radius = .48 - .05 * t;
      return face(radius * Math.cos(u), -.7 + t * .78, radius * Math.sin(u), Math.cos(u), 0, Math.sin(u));
    }
    if (i < 1536) {
      const u = (i - 1280) / 256 * Math.PI * 2;
      return face(.48 * Math.cos(u), .08, .48 * Math.sin(u), Math.cos(u), .15, Math.sin(u));
    }
    if (i < 1990) {
      const t = (i - 1536) / 454, angle = -Math.PI / 2 + t * Math.PI;
      const u = (i - 1536) / 454 * Math.PI * 2;
      const x = .48 + .26 * Math.cos(angle), y = -.26 + .34 * Math.sin(angle);
      return face(x, y, .02 * Math.sin(u), Math.cos(angle), Math.sin(angle), 0);
    }
    const steamIndex = i - 1990, strand = steamIndex % 3, t = Math.floor(steamIndex / 3) / 104;
    return face(-.22 + strand * .22 + Math.sin(t * 7 + strand) * (.04 + t * .06), .18 + t * .72, .04 * Math.cos(t * 4), 0, 0, 1, { steam: true, phase: strand * 2.1 + t * 7 });
  });
}

function repeatTo(points: ScenePoint[], count: number): ScenePoint[] {
  if (!points.length) return Array.from({ length: count }, () => face(0, 0, 0, 0, 0, 1));
  return Array.from({ length: count }, (_, i) => points[i % points.length]);
}

const layers: Box[] = [
  { cx: 0, cy: -.55, cz: 0, sx: 1.45, sy: .3, sz: .7 },
  { cx: 0, cy: -.12, cz: 0, sx: 1.15, sy: .3, sz: .62 },
  { cx: 0, cy: .31, cz: 0, sx: 1.38, sy: .3, sz: .72 },
  { cx: 0, cy: .72, cz: 0, sx: .88, sy: .22, sz: .56 },
];
const dockerBoxes: Box[] = [
  { cx: -.34, cy: -.3, cz: 0, sx: .72, sy: .58, sz: .68 }, { cx: .36, cy: -.3, cz: 0, sx: .72, sy: .58, sz: .68 },
  { cx: 0, cy: .32, cz: 0, sx: .72, sy: .58, sz: .68 },
];
const rackBoxes: Box[] = [{ cx: 0, cy: 0, cz: 0, sx: 1.08, sy: 1.7, sz: .62 }, ...Array.from({ length: 5 }, (_, i) => ({ cx: 0, cy: -.65 + i * .32, cz: .34, sx: .84, sy: .22, sz: .08 }))];
const backendBoxes: Box[] = [
  { cx: -.45, cy: .25, cz: 0, sx: .52, sy: .55, sz: .58 }, { cx: .45, cy: .25, cz: 0, sx: .52, sy: .55, sz: .58 },
  { cx: 0, cy: -.4, cz: 0, sx: 1.12, sy: .44, sz: .6 },
];
const springBoxes: Box[] = Array.from({ length: 4 }, (_, i) => ({ cx: 0, cy: -.58 + i * .38, cz: 0, sx: .72 + (i % 2) * .18, sy: .28, sz: .62 }));

const motion = (rotationX: number, rotationY: number, rollAmplitude: number, rollFrequency: number, deformation: SceneMotion['deformation']): SceneMotion => ({ rotationX, rotationY, rollAmplitude, rollFrequency, deformation });
export const sceneRegistry: Record<SceneKey, SceneDefinition> = {
  torus: { key: 'torus', motion: motion(.12, .18, .16, .27, 'torus'), create: torus },
  'arch-linux': { key: 'arch-linux', motion: motion(.07, .13, .05, .18, 'flow'), create: archLinux },
  'layered-structure': { key: 'layered-structure', motion: motion(.05, .09, .025, .16, 'pulse'), create: () => boxCloud(layers) },
  'computational-network': { key: 'computational-network', motion: motion(.08, .15, .04, .2, 'none'), create: () => sphere(true) },
  coffee: { key: 'coffee', motion: motion(.035, .07, .018, .12, 'steam'), create: coffee },
  java: { key: 'java', motion: motion(.06, .11, .03, .17, 'none'), create: () => sphere(false) },
  'spring-boot': { key: 'spring-boot', motion: motion(.055, .1, .025, .16, 'pulse'), create: () => boxCloud(springBoxes) },
  docker: { key: 'docker', motion: motion(.07, .12, .035, .19, 'pulse'), create: () => boxCloud(dockerBoxes) },
  'server-rack': { key: 'server-rack', motion: motion(.045, .09, .02, .14, 'pulse'), create: () => boxCloud(rackBoxes) },
};

export const chapterSceneRegistry: Record<ChapterKey, { default: SceneKey; contextual?: Record<string, SceneKey> }> = {
  home: { default: 'torus' },
  about: { default: 'arch-linux' },
  engineering: { default: 'layered-structure', contextual: { backend: 'java', applications: 'spring-boot', architecture: 'layered-structure', containers: 'docker', infrastructure: 'server-rack' } },
  projects: { default: 'computational-network' },
  contact: { default: 'coffee' },
};

export function createScenePoints(key: SceneKey): ScenePoint[] { return sceneRegistry[key].create(); }

export interface SceneFrame { points: ScenePoint[]; motion: SceneMotion; progress: number; scene: SceneKey }
export class AsciiSceneManager {
  private cache = new Map<SceneKey, ScenePoint[]>();
  private source: ScenePoint[];
  private target: ScenePoint[];
  private sourceMotion: SceneMotion;
  private targetMotion: SceneMotion;
  private startedAt = 0;
  private framePoints: ScenePoint[];
  private sceneKey: SceneKey;

  constructor(initial: SceneKey) {
    this.sceneKey = initial;
    this.target = this.points(initial);
    this.source = this.target;
    this.targetMotion = sceneRegistry[initial].motion;
    this.sourceMotion = this.targetMotion;
    this.framePoints = this.target.map(point => ({ ...point }));
  }
  get activeScene() { return this.sceneKey; }
  private points(key: SceneKey) { let value = this.cache.get(key); if (!value) { value = createScenePoints(key); this.cache.set(key, value); } return value; }

  select(key: SceneKey, now: number, current?: ScenePoint[], instant = false, currentMotion?: SceneMotion) {
    if (key === this.sceneKey) return;
    const currentFrame = current ?? this.framePoints;
    this.source = currentFrame.map(point => ({ ...point }));
    this.sourceMotion = currentMotion ?? this.targetMotion;
    this.target = this.points(key);
    this.targetMotion = sceneRegistry[key].motion;
    this.startedAt = now;
    this.sceneKey = key;
    if (instant) { this.source = this.target; this.sourceMotion = this.targetMotion; }
  }

  update(now: number): SceneFrame {
    const raw = this.source === this.target ? 1 : Math.min(1, Math.max(0, (now - this.startedAt) / asciiMotionConfig.sceneTransitionMs));
    const progress = raw * raw * (3 - 2 * raw);
    const count = this.target.length;
    for (let i = 0; i < count; i++) {
      const a = this.source[i % this.source.length], b = this.target[i];
      let p = this.framePoints[i];
      if (!p) { p = { ...b }; this.framePoints[i] = p; }
      p.x = a.x + (b.x - a.x) * progress; p.y = a.y + (b.y - a.y) * progress; p.z = a.z + (b.z - a.z) * progress;
      p.nx = a.nx + (b.nx - a.nx) * progress; p.ny = a.ny + (b.ny - a.ny) * progress; p.nz = a.nz + (b.nz - a.nz) * progress;
      p.u = b.u; p.v = b.v; p.phase = b.phase; p.steam = b.steam; p.accent = b.accent;
    }
    const mix = (from: number, to: number) => from + (to - from) * progress;
    const activeMotion = this.targetMotion;
    const fromMotion = this.sourceMotion;
    return {
      points: this.framePoints,
      progress: raw,
      scene: this.sceneKey,
      motion: {
        rotationX: mix(fromMotion.rotationX, activeMotion.rotationX),
        rotationY: mix(fromMotion.rotationY, activeMotion.rotationY),
        rollAmplitude: mix(fromMotion.rollAmplitude, activeMotion.rollAmplitude),
        rollFrequency: mix(fromMotion.rollFrequency, activeMotion.rollFrequency),
        deformation: activeMotion.deformation,
      },
    };
  }
}
