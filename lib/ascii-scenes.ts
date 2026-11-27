import { asciiMotionConfig } from './ascii-motion';

export type SceneKey = 'torus' | 'arch-linux' | 'layered-structure' | 'computational-network' | 'coffee' | 'java' | 'spring-boot' | 'docker' | 'server-rack';
export type ChapterKey = 'home' | 'about' | 'engineering' | 'projects' | 'contact';

export interface ScenePoint {
  x: number; y: number; z: number;
  nx: number; ny: number; nz: number;
  u?: number; v?: number; phase?: number; steam?: boolean; accent?: boolean;
}
export interface SceneMotion {
  rotationX: number; rotationY: number; rollAmplitude: number; rollFrequency: number;
  deformation: 'torus' | 'steam' | 'pulse' | 'flow' | 'none';
  orientation: 'spin' | 'sway';
}
export interface SceneDefinition { key: SceneKey; motion: SceneMotion; create: () => ScenePoint[] }

const SAMPLE_COUNT = 72 * 32;
type Vec3 = { x: number; y: number; z: number };
type Vec2 = { x: number; y: number };
type Box = { cx: number; cy: number; cz: number; sx: number; sy: number; sz: number };
const face = (x: number, y: number, z: number, nx: number, ny: number, nz: number, extra: Partial<ScenePoint> = {}): ScenePoint => ({ x, y, z, nx, ny, nz, ...extra });
const distance = (a: Vec3, b: Vec3) => Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
const normal2D = { x: 0, y: 0, z: 1 };

// The Home torus is the original, approved representation and stays unchanged.
function torus(): ScenePoint[] {
  const result: ScenePoint[] = [];
  for (let i = 0; i < 72; i++) for (let j = 0; j < 32; j++) {
    const u = i / 72 * Math.PI * 2, v = j / 32 * Math.PI * 2, radius = .76 + .34 * Math.cos(v);
    result.push(face(radius * Math.cos(u), .34 * Math.sin(v), radius * Math.sin(u), Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u), { u, v }));
  }
  return result;
}

function line(a: Vec3, b: Vec3, density = 48, normal: Vec3 = normal2D, extra: Partial<ScenePoint> = {}): ScenePoint[] {
  const steps = Math.max(1, Math.ceil(distance(a, b) * density));
  return Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps;
    return face(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t, normal.x, normal.y, normal.z, extra);
  });
}

function path2D(points: Vec2[], z = 0, density = 48, close = false): ScenePoint[] {
  const result: ScenePoint[] = [];
  const count = close ? points.length : points.length - 1;
  for (let i = 0; i < count; i++) {
    const start = points[i], end = points[(i + 1) % points.length];
    result.push(...line({ ...start, z }, { ...end, z }, density));
  }
  return result;
}

function fillPolygon(polygon: Vec2[], step = .04, z = .015, extra: Partial<ScenePoint> = {}): ScenePoint[] {
  const ys = polygon.map(point => point.y);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const result: ScenePoint[] = [];
  for (let y = minY; y <= maxY; y += step) {
    const intersections: number[] = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      if ((a.y <= y && b.y > y) || (b.y <= y && a.y > y)) intersections.push(a.x + (y - a.y) * (b.x - a.x) / (b.y - a.y));
    }
    intersections.sort((a, b) => a - b);
    for (let i = 0; i + 1 < intersections.length; i += 2) {
      for (let x = intersections[i]; x <= intersections[i + 1]; x += step) result.push(face(x, y, z, 0, 0, 1, extra));
    }
  }
  return result;
}

function horizontalRing(cx: number, cy: number, cz: number, rx: number, rz: number, count = 96): ScenePoint[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = i / count * Math.PI * 2;
    return face(cx + Math.cos(angle) * rx, cy, cz + Math.sin(angle) * rz, 0, 1, 0);
  });
}

function archLinux(): ScenePoint[] {
  // A single continuous A-shaped contour preserves the Arch mark's open center.
  const contour = [
    { x: -.78, y: -.72 }, { x: -.04, y: .88 }, { x: .79, y: -.72 },
    { x: .42, y: -.72 }, { x: .22, y: -.29 }, { x: -.27, y: -.29 },
    { x: -.46, y: -.72 },
  ];
  const result = path2D(contour, 0, 70, true);
  // A narrow parallel stroke gives the character drawing weight without filling its counter.
  result.push(...line({ x: -.24, y: -.37, z: .008 }, { x: .19, y: -.37, z: .008 }, 70));
  return result;
}

function boxFrame(box: Box, density = 36): ScenePoint[] {
  const { cx, cy, cz, sx, sy, sz } = box;
  const x0 = cx - sx / 2, x1 = cx + sx / 2;
  const y0 = cy - sy / 2, y1 = cy + sy / 2;
  const z0 = cz - sz / 2, z1 = cz + sz / 2;
  const corners: Vec3[] = [
    { x: x0, y: y0, z: z0 }, { x: x1, y: y0, z: z0 }, { x: x1, y: y1, z: z0 }, { x: x0, y: y1, z: z0 },
    { x: x0, y: y0, z: z1 }, { x: x1, y: y0, z: z1 }, { x: x1, y: y1, z: z1 }, { x: x0, y: y1, z: z1 },
  ];
  const edges: [number, number][] = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  const points = edges.flatMap(([a, b]) => line(corners[a], corners[b], density, { x: .28, y: .32, z: .9 }));
  return points;
}

function architecture(): ScenePoint[] {
  const result: ScenePoint[] = [];
  const widths = [1.28, 1.02, 1.42];
  const ys = [-.52, 0, .52];
  for (let i = 0; i < widths.length; i++) {
    const layer: Box = { cx: 0, cy: ys[i], cz: 0, sx: widths[i], sy: .28, sz: .46 };
    result.push(...boxFrame(layer, 38));
    // Front face partitions read as independent software layers.
    const z = layer.sz / 2 + .002;
    result.push(...line({ x: -widths[i] * .34, y: ys[i] - .08, z }, { x: widths[i] * .34, y: ys[i] - .08, z }, 34, { x: 0, y: .1, z: 1 }));
    result.push(...line({ x: -widths[i] * .34, y: ys[i] + .08, z }, { x: widths[i] * .34, y: ys[i] + .08, z }, 34, { x: 0, y: .1, z: 1 }));
  }
  // A central spine makes the relationship between layers explicit.
  for (const x of [-.42, .42]) result.push(...line({ x, y: -.78, z: .25 }, { x, y: .78, z: .25 }, 30, { x: 0, y: 0, z: 1 }));
  return result;
}

const graphNodes: Vec3[] = [
  { x: 0, y: 0, z: .12 },
  { x: -.7, y: .38, z: -.12 }, { x: -.34, y: .73, z: .1 }, { x: .34, y: .72, z: -.12 },
  { x: .72, y: .32, z: .16 }, { x: .58, y: -.42, z: -.08 }, { x: .02, y: -.76, z: .13 },
  { x: -.62, y: -.43, z: -.16 },
];

function nodeSphere(center: Vec3, radius: number, phase: number): ScenePoint[] {
  const result: ScenePoint[] = [];
  const latitudes = 10, longitudes = 14;
  for (let lat = 0; lat <= latitudes; lat++) {
    const phi = Math.PI * lat / latitudes;
    for (let lon = 0; lon < longitudes; lon++) {
      const theta = Math.PI * 2 * lon / longitudes;
      const nx = Math.sin(phi) * Math.cos(theta), ny = Math.cos(phi), nz = Math.sin(phi) * Math.sin(theta);
      result.push(face(center.x + nx * radius, center.y + ny * radius, center.z + nz * radius, nx, ny, nz, { phase }));
    }
  }
  return result;
}

function computationalNetwork(): ScenePoint[] {
  const result: ScenePoint[] = [];
  for (let i = 1; i < graphNodes.length; i++) {
    result.push(...line(graphNodes[0], graphNodes[i], 30, { x: .12, y: .2, z: .96 }));
    result.push(...line(graphNodes[i], graphNodes[i === graphNodes.length - 1 ? 1 : i + 1], 24, { x: .12, y: .2, z: .96 }));
  }
  graphNodes.forEach((center, index) => result.push(...nodeSphere(center, index === 0 ? .13 : .095, index * .8)));
  return result;
}

function cup(withHandle: boolean, steamStrands: number): ScenePoint[] {
  const result: ScenePoint[] = [];
  const levels = 18, around = 48;
  const bottomY = -.58, topY = .22, bottomRadius = .34, topRadius = .57;
  // A lathed, tapered wall sampled in horizontal rings forms a cup rather than a helix.
  for (let row = 0; row <= levels; row++) {
    const t = row / levels, y = bottomY + (topY - bottomY) * t;
    const radius = bottomRadius + (topRadius - bottomRadius) * t;
    for (let i = 0; i < around; i++) {
      const angle = i / around * Math.PI * 2, nx = Math.cos(angle), nz = Math.sin(angle);
      result.push(face(radius * nx, y, radius * nz, nx * .86, .3, nz * .86));
    }
  }
  result.push(...horizontalRing(0, topY, 0, topRadius, topRadius, 112));
  // Coffee surface, slightly below the rim, with concentric rings.
  for (let ring = 1; ring <= 8; ring++) {
    const radius = topRadius * .88 * ring / 8;
    result.push(...horizontalRing(0, topY - .035, 0, radius, radius, 48));
  }
  if (withHandle) {
    const steps = 100, tube = 10, centerX = .57, centerY = -.14, major = .32, minor = .075;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, angle = -Math.PI * .48 + t * Math.PI * .96;
      for (let j = 0; j < tube; j++) {
        const phi = j / tube * Math.PI * 2;
        const radial = major + minor * Math.cos(phi);
        const x = centerX + radial * Math.cos(angle), y = centerY + radial * Math.sin(angle), z = minor * Math.sin(phi);
        result.push(face(x, y, z, Math.cos(phi) * Math.cos(angle), Math.cos(phi) * Math.sin(angle), Math.sin(phi)));
      }
    }
  }
  for (let strand = 0; strand < steamStrands; strand++) {
    const steps = 110, phase = strand * 2.15;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, x = (strand - (steamStrands - 1) / 2) * .2 + Math.sin(t * 7 + phase) * (.035 + t * .07);
      const y = topY + .08 + t * .72, z = .015 * Math.cos(t * 5 + phase);
      result.push(face(x, y, z, 0, 0, 1, { steam: true, phase: phase + t * 7 }));
    }
  }
  return result;
}

function javaCup(): ScenePoint[] { return cup(false, 3); }
function coffeeMug(): ScenePoint[] { return cup(true, 2); }

function springPipeline(): ScenePoint[] {
  const result: ScenePoint[] = [];
  const centers = [-.62, 0, .62];
  centers.forEach((cx, index) => {
    const module: Box = { cx, cy: 0, cz: 0, sx: .42, sy: .68, sz: .42 };
    result.push(...boxFrame(module, 34));
    const z = module.sz / 2 + .005;
    result.push(...line({ x: cx - .12, y: -.12, z }, { x: cx + .12, y: -.12, z }, 28));
    result.push(...line({ x: cx - .12, y: .12, z }, { x: cx + .12, y: .12, z }, 28));
    if (index < centers.length - 1) {
      const start = cx + module.sx / 2, end = centers[index + 1] - module.sx / 2;
      result.push(...line({ x: start, y: 0, z: .02 }, { x: end, y: 0, z: .02 }, 40));
      result.push(...line({ x: end - .07, y: .06, z: .02 }, { x: end, y: 0, z: .02 }, 40));
      result.push(...line({ x: end - .07, y: -.06, z: .02 }, { x: end, y: 0, z: .02 }, 40));
    }
  });
  return result;
}

function dockerWhale(): ScenePoint[] {
  const result: ScenePoint[] = [];
  const body: Vec2[] = [
    { x: -.92, y: .08 }, { x: -.81, y: .31 }, { x: -.55, y: .43 }, { x: -.2, y: .42 },
    { x: .14, y: .31 }, { x: .42, y: .12 }, { x: .48, y: -.13 }, { x: .25, y: -.36 },
    { x: -.25, y: -.39 }, { x: -.65, y: -.27 }, { x: -.86, y: -.09 },
  ];
  result.push(...fillPolygon(body, .035, 0));
  result.push(...path2D(body, .01, 58, true));
  // Raised tail flukes, small fin and an eye make the shipping containers read as a whale carrier.
  result.push(...path2D([{ x: .4, y: .08 }, { x: .76, y: .35 }, { x: .68, y: .08 }, { x: .86, y: -.18 }, { x: .38, y: -.12 }], .02, 54, true));
  result.push(...path2D([{ x: -.05, y: -.27 }, { x: .2, y: -.52 }, { x: .39, y: -.28 }], .03, 48, true));
  result.push(face(-.76, .17, .03, 0, 0, 1, { accent: true }));
  const lower = [-.32, -.02, .28];
  lower.forEach(cx => {
    const polygon = [{ x: cx - .14, y: .43 }, { x: cx + .14, y: .43 }, { x: cx + .14, y: .65 }, { x: cx - .14, y: .65 }];
    result.push(...fillPolygon(polygon, .045, .025));
    result.push(...path2D(polygon, .04, 50, true));
    for (let rib = -1; rib <= 1; rib++) result.push(...line({ x: cx + rib * .065, y: .45, z: .045 }, { x: cx + rib * .065, y: .63, z: .045 }, 32));
  });
  [-.17, .13].forEach(cx => {
    const polygon = [{ x: cx - .14, y: .67 }, { x: cx + .14, y: .67 }, { x: cx + .14, y: .85 }, { x: cx - .14, y: .85 }];
    result.push(...fillPolygon(polygon, .045, .035));
    result.push(...path2D(polygon, .05, 50, true));
    for (let rib = -1; rib <= 1; rib++) result.push(...line({ x: cx + rib * .065, y: .69, z: .055 }, { x: cx + rib * .065, y: .83, z: .055 }, 32));
  });
  return result;
}

function serverRack(): ScenePoint[] {
  const result: ScenePoint[] = [];
  const frame: Box = { cx: 0, cy: 0, cz: 0, sx: 1.04, sy: 1.7, sz: .52 };
  result.push(...boxFrame(frame, 44));
  const frontZ = frame.sz / 2 + .01;
  for (let row = 0; row < 5; row++) {
    const y = .63 - row * .31;
    const drawer: Vec2[] = [
      { x: -.39, y: y - .105 }, { x: .39, y: y - .105 },
      { x: .39, y: y + .105 }, { x: -.39, y: y + .105 },
    ];
    result.push(...path2D(drawer, frontZ, 48, true));
    result.push(...line({ x: -.29, y, z: frontZ + .002 }, { x: .15, y, z: frontZ + .002 }, 34));
    result.push(...line({ x: .25, y: y - .035, z: frontZ + .003 }, { x: .25, y: y + .035, z: frontZ + .003 }, 24, normal2D, { accent: row === 2 }));
  }
  // Recessed side rails and feet establish the depth of the cabinet.
  result.push(...line({ x: -.43, y: -.91, z: .26 }, { x: -.43, y: .91, z: .26 }, 38));
  result.push(...line({ x: .43, y: -.91, z: .26 }, { x: .43, y: .91, z: .26 }, 38));
  result.push(...line({ x: -.42, y: -.88, z: -.24 }, { x: -.42, y: -.88, z: .24 }, 38));
  result.push(...line({ x: .42, y: -.88, z: -.24 }, { x: .42, y: -.88, z: .24 }, 38));
  return result;
}

const motion = (rotationX: number, rotationY: number, rollAmplitude: number, rollFrequency: number, deformation: SceneMotion['deformation'], orientation: SceneMotion['orientation'] = 'spin'): SceneMotion => ({ rotationX, rotationY, rollAmplitude, rollFrequency, deformation, orientation });
export const sceneRegistry: Record<SceneKey, SceneDefinition> = {
  torus: { key: 'torus', motion: motion(.12, .18, .16, .27, 'torus'), create: torus },
  'arch-linux': { key: 'arch-linux', motion: motion(.075, .12, .026, .13, 'flow', 'sway'), create: archLinux },
  'layered-structure': { key: 'layered-structure', motion: motion(.07, .1, .018, .14, 'pulse', 'sway'), create: architecture },
  'computational-network': { key: 'computational-network', motion: motion(.045, .075, .02, .14, 'none'), create: computationalNetwork },
  coffee: { key: 'coffee', motion: motion(.06, .09, .025, .14, 'steam', 'sway'), create: coffeeMug },
  java: { key: 'java', motion: motion(.055, .085, .024, .15, 'steam', 'sway'), create: javaCup },
  'spring-boot': { key: 'spring-boot', motion: motion(.07, .105, .022, .16, 'pulse', 'sway'), create: springPipeline },
  docker: { key: 'docker', motion: motion(.065, .095, .022, .13, 'flow', 'sway'), create: dockerWhale },
  'server-rack': { key: 'server-rack', motion: motion(.065, .1, .02, .13, 'pulse', 'sway'), create: serverRack },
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
    this.framePoints.length = count;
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
        orientation: activeMotion.orientation,
      },
    };
  }
}
