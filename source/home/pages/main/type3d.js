import * as T from "three";
export function create(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setSize(1216, 552, false);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(16, 1216 / 552, 0.1, 120);
  cam.position.z = 9;
  const parent = new T.Group();
  scene.add(parent);
  const ink = "#272b40";
  const items = [];
  function glyph(s, x, w, h, col, gradient = false) {
    const g = new T.ExtrudeGeometry(s, {
      depth: 0.132,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 5,
      curveSegments: 64,
    });
    g.center();
    g.computeBoundingBox();
    let size = g.boundingBox.getSize(new T.Vector3());
    g.scale(w / size.x, h / size.y, 1);
    const front = new T.MeshStandardMaterial({
      roughness: 0.53,
      color: col,
      metalness: 0.035,
    });
    if (gradient) {
      const a = new T.Color("#738262"),
        b = new T.Color("#9b82b4");
      const position = g.attributes.position,
        colors = [];
      for (let i = 0; i < position.count; i++) {
        const k = 0.5 + (position.getX(i) - position.getY(i)) * 0.41;
        colors.push(
          ...a
            .clone()
            .lerp(b, Math.min(1, Math.max(0, k)))
            .toArray(),
        );
      }
      g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      front.vertexColors = true;
    }
    const side = new T.MeshStandardMaterial({
      color: gradient ? "#827596" : "#595975",
      roughness: 0.3,
    });
    const o = new T.Mesh(g, [front, side]);
    o.position.x = x;
    parent.add(o);
    items.push(o);
    return o;
  }
  const z = new T.Shape();
  [
    [0, 1],
    [0.96, 1],
    [0.96, 0.825],
    [0.293, 0.195],
    [0.98, 0.195],
    [0.98, 0],
    [0, 0],
    [0, 0.175],
    [0.665, 0.805],
    [0, 0.805],
  ].forEach(([x, y], n) => z[n ? "lineTo" : "moveTo"](x, y));
  glyph(z, -1.49, 1.38, 1.674, ink);
  const o = new T.Shape(),
    hole = new T.Path();
  o.absellipse(0, 0, 0.785, 0.868, 0, Math.PI * 2, false);
  hole.absellipse(0, 0, 0.433, 0.557, 0, Math.PI * 2, true);
  o.holes.push(hole);
  const disc = glyph(o, 0.008, 1.593, 1.727, "#fff", true);
  const j = new T.Shape();
  j.moveTo(0.371, 1);
  j.lineTo(0.798, 1);
  j.lineTo(0.798, 0.309);
  j.bezierCurveTo(0.798, -0.103, 0.039, -0.105, -0.007, 0.268);
  j.lineTo(0.193, 0.31);
  j.bezierCurveTo(0.215, 0.148, 0.596, 0.116, 0.596, 0.34);
  j.lineTo(0.596, 0.817);
  j.lineTo(0.371, 0.817);
  glyph(j, 1.385, 1.191, 1.695, ink);
  const point = new T.Shape();
  point.moveTo(0, 0);
  point.lineTo(1, 0);
  point.lineTo(1, 1);
  point.lineTo(0, 1);
  const dot = glyph(point, 2.169, 0.233, 0.233, "#9275b2");
  dot.position.y = -0.713;
  // Swap materials without rebuilding the geometry or interrupting a spin.
  const original = items.map((item) => item.material);
  const white = [
    new T.MeshStandardMaterial({
      color: "#ffffff",
      emissive: "#707070",
      roughness: 0.53,
    }),
    new T.MeshStandardMaterial({ color: "#bdc7df", roughness: 0.3 }),
  ];
  const root = canvas.ownerDocument.documentElement;
  function syncTheme() {
    const dark = root.dataset.zojTheme === "dark";
    items.forEach((item, i) => {
      item.material = dark && item !== disc ? white : original[i];
    });
  }
  const theme = new MutationObserver(syncTheme);
  theme.observe(root, { attributes: true, attributeFilter: ["data-zoj-theme"] });
  syncTheme();
  const projected = new T.Vector3();
  scene.add(new T.HemisphereLight("#ffffff", "#c6badb", 1.99));
  const sun = new T.DirectionalLight("#fffaf9", 1.55);
  sun.position.set(-4, 6, 8);
  scene.add(sun);
  const rim = new T.DirectionalLight("#d4c3ff", 1.2);
  rim.position.set(4, 1, -2);
  scene.add(rim);
  function paint(x, y, r, showDot = true) {
    parent.rotation.set(x, y, 0);
    disc.rotation.y = r * 2 * Math.PI;
    dot.visible = showDot;
    renderer.render(scene, cam);
    return dot.getWorldPosition(projected).project(cam);
  }
  paint(0, 0, 0);
  return {
    paint,
    dispose() {
      theme.disconnect();
      items.forEach((item) => item.geometry.dispose());
      original.flat().forEach((material) => material.dispose());
      white.forEach((material) => material.dispose());
      renderer.dispose();
    },
  };
}
