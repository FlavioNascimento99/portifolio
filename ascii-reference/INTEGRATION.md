# NASCIMENTO. — ASCII reference

Port of the approved laboratory's mathematical geometry, projection, lighting, depth buffer, glyph ramp and motion defaults. No runtime dependencies. The laboratory UI and lifecycle wrapper are new. No morphing yet; Arch is an approximate silhouette. Network retains the original laboratory's native motion rather than adding a new profile.

## Run

In this directory: `python3 -m http.server 8080` then open `http://localhost:8080/`. Do not use `file://` for ES modules.

## Integration contract

1. Run the reference independently before integrating. Compare all seven scenes at equal CSS canvas dimensions (height 360px), glyph size 7, scale 0.85, speed 1.6, ambient 0.28 and equal device pixel ratio. The generic monospace font must match the original laboratory; do not substitute Geist Mono during equivalence testing.
2. Keep the engine independent of the UI framework. Mount one canvas; initialize once after layout. `initialScene` may select the first scene before the first frame; later chapter changes call `setScene`. On teardown call `dispose()`. Do not initialize on every chapter change.
3. Use `setScene('torus' | 'arch' | 'server' | 'architecture' | 'network' | 'coffee' | 'thinkpad')`. Portfolio mapping: Home → thinkpad, About → arch, Engineering → architecture, Projects → network, Contact → coffee. Torus, Server and ThinkPad remain available in the laboratory.
4. Canvas CSS: `display:block; width:100%; height:100%`; its parent must have definite dimensions, `min-width:0; min-height:0; overflow:hidden`. Keep it within the art stage. Do not apply CSS rotation, blur, mask or scale. Apply the editorial fade only to the right pane.
5. API: `configure({speed,scale,glyph,ambient,motion})`, `pause()`, `play()`, `reset()`, `renderAt(seconds)`, `resize()`, `getStats()`, `dispose()`. For fixed comparisons pause first, then `renderAt(0)`, `renderAt(1.5)`, `renderAt(3)`. Time is the engine's animation clock, not wall-clock time. `play` respects reduced motion. ResizeObserver handles canvas size; visibility changes stop the loop.
6. Verify visual parity before refactoring, changing glyphs, improving normals, using Three.js or adding morphing. Preserve app's existing data, typography, layout and navigation. Capture screenshots of all seven scenes and report discrepancies; don't claim equivalence without visual verification.

The reference is not a complete portfolio implementation. No dependency on a particular framework; integration must adapt to the actual repo. No production changes authorized.

## Portfolio interaction adapter

The canonical geometry builders, surface samples, normals, projection, depth buffer, lighting, glyph mapping, colors and default scene motion remain the source implementation. The portfolio adds a deterministic point-scatter transition around `setScene` while the engine is playing: source samples spread in 3D and resolve into the target samples, with model orientation interpolated alongside them. A new scene interrupts the current transition from its visible intermediate points and orientation. Paused and reduced-motion states switch scenes immediately. Mouse drag on the canvas changes yaw and pitch; touch input remains available to native vertical scrolling.

The application shell is the single native scroll root. Header and navigation stay sticky, and the art region stays sticky inside the stage. The editorial column no longer owns a separate scroll container, so wheel/trackpad input works across the viewport without wheel-event interception.

## ThinkPad home and coffee scene

Home selects `thinkpad`, using the supplied `buildThinkPad(point)` geometry without changing its dimensions or samples. Its scene-specific yaw/pitch profile and 1.65 projection factor are isolated to ThinkPad; all other scene geometry and projection remain unchanged. Contact uses a conventional tapered open mug with a visible rim, coffee surface, base and side handle. Three procedural red steam strands rise above it. Six floating technology references are sourced from the freelancer experience's existing tech stack and orbit the cup in HTML; they are decorative and hidden from assistive technology because the same information is already in the editorial content. Reduced-motion preference stops their drift animation.

## Drag and transition performance

Home → About is scrubbed by page scroll: the ThinkPad lid closes around its hinge and the laptop rises before its samples disperse toward the sides; Arch samples enter from the sides and resolve into the new scene. Scrolling back reverses the effect. Other scene changes use the timed scatter transition; paused and reduced-motion states switch scenes immediately. Drag sensitivity is 0.003 radians per CSS pixel. Transitions use a temporary, evenly sampled point set sized to 65% of the current character grid and bounded between 3,500 and 14,000 points; the full target geometry is restored when the transition completes. Scatter directions are precomputed where needed, and point rotation uses scalar arithmetic to avoid per-sample array allocation.
