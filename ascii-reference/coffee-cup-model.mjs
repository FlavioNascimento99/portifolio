// Conventional open coffee mug: tapered walls, visible rim, liquid surface and handle.
export function buildCoffeeCup(point) {
  const TAU = Math.PI * 2;
  function surface(fn, nu, nv, material, flipNormal = false) {
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = i / nu, v = j / nv, p = fn(u, v), a = fn(u + .0001, v), b = fn(u, v + .0001);
      const ax = a[0] - p[0], ay = a[1] - p[1], az = a[2] - p[2];
      const bx = b[0] - p[0], by = b[1] - p[1], bz = b[2] - p[2];
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const length = Math.hypot(nx, ny, nz) || 1, direction = flipNormal ? -1 : 1;
      point(...p, direction * nx / length, direction * ny / length, direction * nz / length, material, false);
    }
  }

  // Tapered ceramic walls; the second shell defines the dark open interior.
  surface((u, v) => {
    const angle = u * TAU, radius = .49 + .14 * v;
    return [radius * Math.cos(angle) - .16, -.69 + v * 1.2, radius * Math.sin(angle)];
  }, 150, 70, 1, true);
  surface((u, v) => {
    const angle = -u * TAU, radius = .43 + .14 * v;
    return [radius * Math.cos(angle) - .16, -.55 + v * 1.06, radius * Math.sin(angle)];
  }, 120, 60, .65);

  // Rounded lip, bottom and the coffee visible through the opening.
  surface((u, v) => {
    const angle = u * TAU, around = v * TAU, radius = .60 + .035 * Math.cos(around);
    return [radius * Math.cos(angle) - .16, .51 + .035 * Math.sin(around), radius * Math.sin(angle)];
  }, 130, 22, 1);
  surface((u, v) => {
    const angle = u * TAU, radius = v * .49;
    return [radius * Math.cos(angle) - .16, -.68, radius * Math.sin(angle)];
  }, 80, 32, .7);
  surface((u, v) => {
    const angle = u * TAU, radius = v * .49;
    return [radius * Math.cos(angle) - .16, .31, radius * Math.sin(angle)];
  }, 100, 35, .25);

  // Tubular handle attached to the side of the mug.
  surface((u, v) => {
    const angle = -Math.PI / 2 + u * Math.PI, around = v * TAU, radius = .38 + .085 * Math.cos(around);
    return [.43 + radius * Math.cos(angle), -.02 + radius * Math.sin(angle), .085 * Math.sin(around)];
  }, 90, 32, 1);
}
