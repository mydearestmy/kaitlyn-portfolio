// 3D hero (three.js): extruded red star, spinning black vinyl, paper ring and sparkles.
(() => {
  const canvas = document.getElementById("scene");
  if (!canvas || !window.THREE) return;
  const T = THREE,
    reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(35, 1, 0.1, 100);
  cam.position.z = 10;

  // painted studio for reflections: blue / black / red / paper softboxes
  const ec = document.createElement("canvas");
  ec.width = 1024;
  ec.height = 512;
  const g = ec.getContext("2d"),
    grad = g.createLinearGradient(0, 0, 0, 512);
  [
    [0, "#F4EBD3"],
    [0.25, "#6f86ff"],
    [0.45, "#0519B8"],
    [0.58, "#00020F"],
    [0.75, "#FD0000"],
    [0.88, "#00020F"],
    [1, "#F4EBD3"],
  ].forEach(([p, c]) => grad.addColorStop(p, c));
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "rgba(255,255,255,.95)";
  [90, 380, 700, 900].forEach((x) => g.fillRect(x, 60, 46, 250));
  const env = new T.CanvasTexture(ec);
  env.mapping = T.EquirectangularReflectionMapping;
  env.encoding = T.sRGBEncoding;
  scene.environment = env;
  scene.add(new T.AmbientLight(0xffffff, 0.4));
  const key = new T.DirectionalLight(0xffffff, 1.1);
  key.position.set(3, 4, 6);
  scene.add(key);

  const red = new T.MeshStandardMaterial({
    color: 0xfd0000,
    metalness: 0.15,
    roughness: 0.4,
    envMapIntensity: 0.7,
  });
  const pink = new T.MeshStandardMaterial({
    color: 0xff7ec8,
    metalness: 0.1,
    roughness: 0.45,
  });
  const starMat = new T.MeshStandardMaterial({
    color: 0xff0000,
    emissive: 0x3a0000,
    metalness: 0.1,
    roughness: 0.45,
    envMapIntensity: 0.6,
  });
  const paper = new T.MeshStandardMaterial({
    color: 0xf4ebd3,
    metalness: 0.05,
    roughness: 0.6,
  });
  const chrome = new T.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 1,
    roughness: 0.1,
  });

  // vinyl with fine grooves
  const gc = document.createElement("canvas");
  gc.width = gc.height = 512;
  const gx = gc.getContext("2d");
  gx.fillStyle = "#888";
  gx.fillRect(0, 0, 512, 512);
  for (let r = 90; r < 256; r += 3) {
    gx.strokeStyle = r % 6 ? "#aaa" : "#666";
    gx.beginPath();
    gx.arc(256, 256, r, 0, 7);
    gx.stroke();
  }
  const grooves = new T.CanvasTexture(gc);
  const vinyl = new T.MeshStandardMaterial({
    color: 0x0a0a16,
    metalness: 1,
    roughness: 0.3,
    roughnessMap: grooves,
    bumpMap: grooves,
    bumpScale: 0.6,
  });

  const hero = new T.Group();
  scene.add(hero);

  // record (behind, lower right)
  const rec = new T.Group();
  rec.position.set(0.9, -0.4, -1.2);
  rec.rotation.x = Math.PI / 2 - 0.35;
  hero.add(rec);
  const spinner = new T.Group();
  rec.add(spinner);
  spinner.add(
    new T.Mesh(new T.CylinderGeometry(2, 2, 0.1, 128), [chrome, vinyl, vinyl]),
  );
  [
    [1, -Math.PI / 2],
    [-1, Math.PI / 2],
  ].forEach(([s, r]) => {
    const l = new T.Mesh(new T.CircleGeometry(0.72, 64), pink);
    l.rotation.x = r;
    l.position.y = 0.052 * s;
    spinner.add(l);
    const h = new T.Mesh(
      new T.CircleGeometry(0.07, 24),
      new T.MeshBasicMaterial({ color: 0x00020f }),
    );
    h.rotation.x = r;
    h.position.y = 0.054 * s;
    spinner.add(h);
  });

  // extruded five-point star (front)
  const star = new T.Shape(),
    R = 2.1,
    r0 = 0.88;
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5,
      rad = i % 2 ? r0 : R;
    const x = Math.cos(a) * rad,
      y = Math.sin(a) * rad;
    i ? star.lineTo(x, y) : star.moveTo(x, y);
  }
  star.closePath();
  const geo = new T.ExtrudeGeometry(star, {
    depth: 0.55,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 4,
  });
  geo.center();
  const starMesh = new T.Mesh(geo, starMat);
  starMesh.position.set(-0.6, 0.3, 0.6);
  hero.add(starMesh);

  const ring = new T.Mesh(new T.TorusGeometry(3, 0.05, 20, 180), pink);
  ring.rotation.set(1.15, 0.3, 0);
  hero.add(ring);

  const sparkle = (s) => {
    const sh = new T.Shape(),
      q = s * 0.22;
    [
      [0, s],
      [q, q],
      [s, 0],
      [q, -q],
      [0, -s],
      [-q, -q],
      [-s, 0],
      [-q, q],
    ].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    sh.closePath();
    return new T.ShapeGeometry(sh);
  };
  const sg = sparkle(1);
  const stars = [
    [3.1, 2.2, 1, 0.45, 0xf4ebd3],
    [-3.2, -1.2, 1, 0.3, 0xff7ec8],
    [1.6, -2.6, 1.5, 0.35, 0xf4ebd3],
    [-2.4, 2.4, 0, 0.25, 0xff7ec8],
  ].map(([x, y, z, s, c]) => {
    const m = new T.Mesh(
      sg,
      new T.MeshBasicMaterial({ color: c, side: T.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.scale.setScalar(s);
    m.userData.s = s;
    hero.add(m);
    return m;
  });

  let base = { x: 0, y: 0 };
  const fit = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    const a = w / h;
    hero.scale.setScalar(Math.min(0.85, a * 0.88));
    base = { x: 0, y: 0 };
    hero.position.set(base.x, base.y, 0);
  };
  fit();
  addEventListener("resize", fit);

  const mouse = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = (e.clientY / innerHeight) * 2 - 1;
  });
  let visible = true;
  new IntersectionObserver((en) => {
    visible = en[0].isIntersecting;
  }).observe(canvas);

  const draw = (t) => {
    const sc = Math.min(scrollY / innerHeight, 1);
    spinner.rotation.y = t * 0.0012;
    starMesh.rotation.y = Math.sin(t * 0.0006) * 0.5;
    starMesh.rotation.z = Math.sin(t * 0.0004) * 0.08;
    ring.rotation.z = t * 0.0003;
    stars.forEach((s, i) => {
      s.rotation.z = t * 0.0005 * (i + 1);
      s.scale.setScalar(
        s.userData.s * (1 + Math.sin(t * 0.002 + i * 2) * 0.25),
      );
    });
    hero.rotation.y += (mouse.x * 0.35 - hero.rotation.y) * 0.06;
    hero.rotation.x += (mouse.y * 0.25 - hero.rotation.x) * 0.06;
    hero.rotation.z = sc * 0.6;
    hero.position.y = base.y + sc * 1.2;
    renderer.render(scene, cam);
  };
  if (reduce) {
    draw(0);
    addEventListener("resize", () => draw(0));
    return;
  }
  const loop = (t) => {
    if (visible && canvas.clientWidth) draw(t);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
