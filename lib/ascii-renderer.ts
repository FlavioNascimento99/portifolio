import { asciiMotionConfig } from './ascii-motion';
import { AsciiSceneManager, type SceneKey, type SceneMotion, type ScenePoint } from './ascii-scenes';

const ramp = ' .,:;!~=+*#%@';
const light = { x: -.35, y: -.45, z: .82 };

export class AsciiRenderer {
  private readonly context: CanvasRenderingContext2D;
  private readonly scenes = new AsciiSceneManager('torus');
  private frame = 0;
  private width = 0;
  private height = 0;
  private elapsed = 0;
  private previous = 0;
  private paused = false;
  private disposed = false;
  private pointer = { x: 0, y: 0 };
  private readonly resizeObserver: ResizeObserver;
  private latestPoints: ScenePoint[] = [];
  private latestMotion: SceneMotion | undefined;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Canvas 2D indisponível');
    this.context = context;
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    canvas.addEventListener('pointermove', this.onPointerMove);
    this.resize();
    this.previous = performance.now();
    this.frame = requestAnimationFrame(this.draw);
  }

  setPaused(paused: boolean) {
    this.paused = paused;
    this.previous = performance.now();
    if (!paused && !this.frame && !this.disposed) this.frame = requestAnimationFrame(this.draw);
    if (paused) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.render(performance.now(), 0);
    }
  }

  setScene(scene: SceneKey, reducedMotion: boolean) {
    if (scene === this.scenes.activeScene) return;
    const now = performance.now();
    this.scenes.select(scene, now, this.latestPoints, reducedMotion || this.paused, this.latestMotion);
    if (reducedMotion || this.paused) this.render(now, 0);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.resizeObserver.disconnect();
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
  }

  private onPointerMove = (event: PointerEvent) => {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width && rect.height) this.pointer = { x: (event.clientX - rect.left) / rect.width - .5, y: (event.clientY - rect.top) / rect.height - .5 };
  };

  private resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = rect.width;
    this.height = rect.height;
    if (!this.width || !this.height) return;
    const w = Math.round(this.width * dpr), h = Math.round(this.height * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.render(performance.now(), 0);
  }

  private draw = (now: number) => {
    this.frame = 0;
    if (this.disposed || this.paused || !this.width || !this.height) return;
    const delta = Math.min(Math.max((now - this.previous) / 1000, 0), .05);
    this.previous = now;
    this.elapsed += delta;
    this.render(now, delta);
    this.frame = requestAnimationFrame(this.draw);
  };

  private render(now: number, _delta: number) {
    if (!this.width || !this.height) return;
    const ctx = this.context;
    const frame = this.scenes.update(now);
    this.latestPoints = frame.points;
    this.latestMotion = frame.motion;
    const time = this.elapsed * asciiMotionConfig.speedMultiplier;
    ctx.fillStyle = '#101010';
    ctx.fillRect(0, 0, this.width, this.height);
    const cell = Math.max(10, Math.min(15, this.width / 48));
    ctx.font = `${cell}px "Geist Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const angleY = frame.motion.orientation === 'sway'
      ? Math.sin(time * .32) * frame.motion.rotationY + this.pointer.x * .14
      : time * frame.motion.rotationY + this.pointer.x * .14;
    const angleX = frame.motion.orientation === 'sway'
      ? Math.sin(time * .24 + 1.1) * frame.motion.rotationX + this.pointer.y * .1
      : time * frame.motion.rotationX + this.pointer.y * .1;
    const angleZ = Math.sin(time * frame.motion.rollFrequency) * frame.motion.rollAmplitude;
    const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
    const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
    const cosZ = Math.cos(angleZ), sinZ = Math.sin(angleZ);
    const scale = Math.min(this.width / 2.65, this.height / 2.55) * asciiMotionConfig.modelScale;
    const camera = asciiMotionConfig.cameraDistance;
    const projected = frame.points.map(point => {
      const deform = this.deform(point, frame.motion, time);
      const rx = deform.x * cosY + deform.z * sinY, rz = -deform.x * sinY + deform.z * cosY;
      const rnx = deform.nx * cosY + deform.nz * sinY, rnz = -deform.nx * sinY + deform.nz * cosY;
      const ry = deform.y * cosX - rz * sinX, depth = deform.y * sinX + rz * cosX;
      const rny = deform.ny * cosX - rnz * sinX, rnz2 = deform.ny * sinX + rnz * cosX;
      const finalX = rx * cosZ - ry * sinZ, finalY = rx * sinZ + ry * cosZ;
      const finalNx = rnx * cosZ - rny * sinZ, finalNy = rnx * sinZ + rny * cosZ;
      const perspective = camera / (camera - depth);
      const diffuse = Math.max(0, finalNx * light.x + finalNy * light.y + rnz2 * light.z);
      const brightness = Math.min(1, .2 + diffuse * .8);
      return { x: this.width / 2 + finalX * scale * perspective, y: this.height / 2 + finalY * scale * perspective, depth, brightness, accent: point.accent, steam: point.steam };
    }).sort((a, b) => a.depth - b.depth);

    let drawable = projected;
    if (frame.scene !== 'torus') {
      // Opaque scenes keep the nearest projected sample per character cell.
      // This prevents rear surfaces from filling the same glyph grid as the front.
      const nearest = new Map<string, typeof projected[number]>();
      for (const point of projected) {
        const key = `${Math.floor(point.x / cell)}:${Math.floor(point.y / cell)}`;
        const previous = nearest.get(key);
        if (!previous || point.depth > previous.depth) nearest.set(key, point);
      }
      drawable = Array.from(nearest.values()).sort((a, b) => a.depth - b.depth);
    }

    for (const point of drawable) {
      const index = Math.min(ramp.length - 1, Math.floor(point.brightness * (ramp.length - 1)));
      ctx.fillStyle = point.accent ? '#E2231A' : `rgba(229,229,224,${.52 + point.brightness * .48})`;
      if (point.steam && index < 3) continue;
      ctx.fillText(ramp[index], point.x, point.y);
    }
  }

  private deform(point: ScenePoint, motion: SceneMotion, time: number) {
    if (motion.deformation === 'torus' && point.u !== undefined && point.v !== undefined) {
      const deformation = 1 + .045 * Math.sin(point.u * 3 + time * .65) * Math.cos(point.v * 2 - time * .45);
      const ring = .34 * deformation;
      const radius = .76 + ring * Math.cos(point.v);
      return { x: radius * Math.cos(point.u), y: ring * Math.sin(point.v), z: radius * Math.sin(point.u), nx: point.nx, ny: point.ny, nz: point.nz };
    }
    if (motion.deformation === 'steam' && point.steam) {
      const drift = Math.sin(time * .8 + (point.phase ?? 0)) * .07;
      return { ...point, x: point.x + drift, y: point.y + Math.sin(time * .55 + (point.phase ?? 0)) * .035 };
    }
    if (motion.deformation === 'flow') {
      const drift = Math.sin(time * .55 + (point.phase ?? 0)) * .012;
      return { ...point, x: point.x + drift };
    }
    if (motion.deformation === 'pulse') {
      const pulse = 1 + Math.sin(time * .32) * .018;
      return { ...point, x: point.x * pulse, y: point.y * pulse, z: point.z * pulse };
    }
    return point;
  }
}
