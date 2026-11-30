// Reference-inspired procedural laptop. +Y up, +Z toward viewer.
// Uses the canonical engine's point(x,y,z,nx,ny,nz,material,red) contract.
export function buildThinkPad(point) {
  const step = .018;
  const tilt = 14 * Math.PI / 180;

  function box(x, y, z, w, h, d, mat = 1, red = false, transform = null) {
    const dims = [w, h, d];
    for (let axis = 0; axis < 3; axis++) {
      const a = (axis + 1) % 3, b = (axis + 2) % 3;
      const na = Math.max(1, Math.ceil(dims[a] / step)), nb = Math.max(1, Math.ceil(dims[b] / step));
      for (const s of [-1, 1]) for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) {
        const p = [x, y, z], n = [0, 0, 0];
        p[axis] += s * dims[axis] / 2; p[a] += (i / na - .5) * dims[a]; p[b] += (j / nb - .5) * dims[b]; n[axis] = s;
        if (transform) transform(p, n);
        point(...p, ...n, mat, red, transform ? 1 : 0);
      }
    }
  }

  // Lid coordinates are local to the hinge; positive local y runs toward the webcam.
  function lid(p, n) {
    const c = Math.cos(tilt), s = Math.sin(tilt);
    const y = p[1], z = p[2], ny = n[1], nz = n[2];
    p[1] = -.43 + y * c + z * s; p[2] = -.67 - y * s + z * c;
    n[1] = ny * c + nz * s; n[2] = -ny * s + nz * c;
  }
  const L = (x, y, z, w, h, d, m) => box(x, y, z, w, h, d, m, false, lid);

  // Chassis, upper deck and front lip.
  box(0, -.57, .02, 2.12, .19, 1.48, .58);
  box(0, -.463, .02, 2.08, .035, 1.44, .38);
  box(0, -.59, .755, 2.04, .10, .025, .83);
  // Screen back, raised bezel, dark glass in front of backing.
  L(0, .67, 0, 2.12, 1.34, .095, .65);
  L(0, .68, .058, 1.88, 1.07, .018, .13);
  L(0, 1.27, .067, 2.06, .11, .036, .85);
  L(0, .075, .067, 2.06, .12, .036, .78);
  for (const x of [-1.00, 1.00]) L(x, .67, .067, .105, 1.12, .036, .80);
  L(0, 1.27, .089, .065, .043, .012, .25);
  L(0, 1.27, .099, .023, .023, .009, .95);
  // Metallic hinges.
  for (const x of [-.83, .83]) box(x, -.425, -.64, .25, .15, .19, .95);
  // Recessed keyboard bed and staggered key rows.
  box(0, -.433, -.18, 1.94, .026, .88, .18);
  const rows = [[14, -.56, .116], [14, -.43, .116], [13, -.29, .129], [13, -.15, .129], [12, -.01, .14]];
  for (const [count, z, pitch] of rows) {
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * pitch;
      box(x, -.405, z, pitch - .018, .039, .102, .73);
      box(x, -.384, z, pitch - .035, .009, .075, .48);
    }
  }
  // Bottom row, space bar and trackpoint buttons.
  for (const [x, w] of [[-.81, .18], [-.60, .19], [-.39, .18], [0, .55], [.39, .18], [.60, .19], [.81, .18]]) box(x, -.405, .13, w, .04, .105, .76);
  // TrackPoint: a small red spherical cap above the key deck.
  for (let i = 0; i <= 48; i++) for (let j = 0; j <= 20; j++) {
    const a = i / 48 * Math.PI * 2, b = j / 20 * Math.PI / 2;
    const nx = Math.cos(a) * Math.sin(b), ny = Math.cos(b), nz = Math.sin(a) * Math.sin(b);
    point(.015 + .052 * nx, -.369 + .052 * ny, -.19 + .052 * nz, nx, ny, nz, 1, true);
  }
  box(0, -.435, .48, .57, .018, .39, .27);
  for (const x of [-.195, 0, .195]) box(x, -.412, .262, .18, .032, .105, .76);
  for (const x of [-.195, .195]) box(x, -.392, .301, .16, .008, .015, 1, true);
  // Side ports and ventilation, readable in three-quarter views.
  for (const x of [-1.063, 1.063]) {
    for (const z of [-.42, -.18, .10]) {
      box(x, -.555, z, .012, .095, .16, .92);
      box(x * 1.009, -.555, z, .008, .056, .116, .12);
    }
    for (let i = 0; i < 8; i++) box(x * 1.009, -.56, .27 + i * .042, .009, .075, .018, .19);
  }
  // Small palm-rest emblem, without adding raster textures.
  box(.82, -.44, .59, .19, .008, .055, .78);
  box(.89, -.434, .59, .022, .006, .022, 1, true);
}
