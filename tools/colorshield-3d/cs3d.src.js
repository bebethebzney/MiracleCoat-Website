/* Miracle ColorShield 3D viewer (V252) — three.js 번들 진입점.
   · Range Rover Sport 2018 GLB(경량화·meshopt 압축) 한 번만 로드 → 색상 변경은 차체('Car Paint') 재질 값만 바꿔서 처리 (모델 재로딩 없음)
   · 렌더는 "필요할 때만"(드래그/전환 중) rAF 를 돕니다. 화면 밖이면 멈춥니다. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, PlaneGeometry, BoxGeometry, MeshBasicMaterial,
  MeshStandardMaterial, MeshPhysicalMaterial, PointLight, PMREMGenerator, CanvasTexture, NeutralToneMapping, SRGBColorSpace,
  DoubleSide, Box3, Vector3, MathUtils, LinearSRGBColorSpace
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

var FIN = { /* 필름 질감 추정값 (영상 육안 판단): gloss / metallic / pearl */
  gloss:    { metalness: 0.05, roughness: 0.22, ccr: 0.03, irid: 0 },
  metallic: { metalness: 0.55, roughness: 0.30, ccr: 0.03, irid: 0 },
  pearl:    { metalness: 0.30, roughness: 0.26, ccr: 0.03, irid: 0.45 }
};

function studioEnv(renderer) {
  var s = new Scene(); s.background = new Color(0x0d0d10);
  function box(w, h, d, x, y, z, k, rx, ry) {
    var m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(k, k, k) }));
    m.position.set(x, y, z); if (rx) m.rotation.x = rx; if (ry) m.rotation.y = ry; s.add(m);
  }
  box(14, 0.2, 9, 0, 7, 0, 7.5);            /* 천장 소프트박스 */
  box(0.4, 3, 12, -7.5, 2.5, 0, 4.2);       /* 좌측 스트립 */
  box(0.4, 3, 12, 7.5, 2.5, 0, 4.2);        /* 우측 스트립 */
  box(12, 3, 0.4, 0, 2.6, -8, 3.2);         /* 후방 */
  box(10, 2.2, 0.4, 0, 1.6, 8.5, 2.2);      /* 전방 필 */
  box(40, 0.2, 40, 0, -1.2, 0, 0.35);       /* 바닥 */
  var pm = new PMREMGenerator(renderer); var t = pm.fromScene(s, 0.035).texture; pm.dispose(); return t;
}

function shadowTex() {
  var c = document.createElement('canvas'); c.width = 256; c.height = 256; var g = c.getContext('2d');
  var gr = g.createRadialGradient(128, 128, 8, 128, 128, 126);
  gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(0.45, 'rgba(0,0,0,.34)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

function start(o) {
  var canvas = o.canvas, stage = o.stage, mobile = matchMedia('(max-width:820px)').matches || /Mobi|Android/i.test(navigator.userAgent);
  var renderer;
  try { renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { o.onError && o.onError('webgl'); return null; }
  var dprMax = mobile ? 1.5 : 2;
  renderer.setClearColor(0x000000, 0); renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = SRGBColorSpace;
  var scene = new Scene(), cam = new PerspectiveCamera(26, 1, 0.1, 80), env = studioEnv(renderer); scene.environment = env;
  var root = new Group(), car = new Group(); root.add(car); scene.add(root);
  var body = null, interior = null, matsAll = {}, shadow, loaded = false, alive = true, visible = true, dirty = true, raf = 0;
  var yaw = MathUtils.degToRad(-34), yawT = yaw, vel = 0, drag = false, lastX = 0, lastT = 0, intro = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) intro = 1;
  var tw = null, cur = { c: new Color('#C8D9ED'), m: 0, r: 0.2, i: 0 };

  function size() {
    var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprMax)); renderer.setSize(w, h, false);
    cam.aspect = w / h; var vf = MathUtils.degToRad(cam.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * cam.aspect);
    var R = 3.0, d = Math.max(R / Math.sin(Math.min(vf, hf) / 2) * 0.60, 2.65 / Math.tan(hf / 2));   /* 세로 기준 / 옆모습(차 길이 4.6) 전체가 가로에 들어오는 거리 중 큰 값 */ cam.position.set(0, 1.15 + d * 0.06, d); cam.lookAt(0, 0.62, 0); cam.updateProjectionMatrix(); dirty = true;
  }
  function applyBody() {
    if (!body) return; body.color.copy(cur.c); body.metalness = cur.m; body.roughness = cur.r;
    body.iridescence = cur.i; body.needsUpdate = false;
  }
  function render() { raf = 0; if (!alive) return;
    var now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000 || 0.016); lastT = now; var moving = false;
    if (intro < 1) { intro = Math.min(1, intro + dt / 1.6); var e = 1 - Math.pow(1 - intro, 3); yaw = MathUtils.lerp(yawT - MathUtils.degToRad(26), yawT, e); moving = true; }
    else if (!drag && Math.abs(vel) > 0.0004) { yaw += vel; vel *= Math.pow(0.0035, dt); moving = true; }
    if (tw) { var k = Math.min(1, (now - tw.t0) / tw.d), e2 = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      cur.c.copy(tw.c0).lerp(tw.c1, e2); cur.m = MathUtils.lerp(tw.m0, tw.m1, e2); cur.r = MathUtils.lerp(tw.r0, tw.r1, e2); cur.i = MathUtils.lerp(tw.i0, tw.i1, e2);
      applyBody(); moving = true; if (k >= 1) tw = null; }
    car.rotation.y = yaw; if (shadow) shadow.rotation.z = yaw;   /* 그림자는 차와 함께 */
    renderer.render(scene, cam); dirty = false;
    if (moving || drag) tick();
  }
  function tick() { if (!raf && alive && visible) raf = requestAnimationFrame(render); }
  function kick() { dirty = true; tick(); }

  /* 입력: 좌우 드래그로 회전 (세로 스크롤은 브라우저에 맡김) */
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', function (e) { drag = true; lastX = e.clientX; vel = 0; intro = 1; try { canvas.setPointerCapture(e.pointerId); } catch (_) { } canvas.classList.add('is-drag'); kick(); });
  canvas.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - lastX; lastX = e.clientX; var dy = dx * 0.0085; yaw += dy; vel = dy; yawT = yaw; kick(); });
  function up() { if (!drag) return; drag = false; canvas.classList.remove('is-drag'); kick(); }
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('lostpointercapture', up);
  canvas.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { yaw -= 0.12; yawT = yaw; intro = 1; kick(); e.preventDefault(); } else if (e.key === 'ArrowRight') { yaw += 0.12; yawT = yaw; intro = 1; kick(); e.preventDefault(); } });
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); });
  canvas.addEventListener('webglcontextrestored', function () { kick(); });

  if ('ResizeObserver' in window) new ResizeObserver(size).observe(stage); else addEventListener('resize', size);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) kick(); }, { rootMargin: '120px' }).observe(stage);
  size();

  var loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  var raw = o.glbData ? (function () { var bin = atob(o.glbData), n = bin.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i); return u.buffer; })() : null;
  function onGltf(g) {
    var m = g.scene; m.rotation.y = -Math.PI / 2;   /* 이 모델은 길이가 X축, 전방 +X → 뷰어 기준(전방 +Z)으로 회전 */
    var W = new Group(); W.add(m); W.updateMatrixWorld(true);        /* W = 외장 + 내장을 함께 크기·위치 조정하는 묶음 */
    var box = new Box3().setFromObject(W), sz = box.getSize(new Vector3()), c = box.getCenter(new Vector3());
    var L = Math.max(sz.x, sz.z), s = 4.6 / L; W.scale.multiplyScalar(s); W.position.sub(c.multiplyScalar(s)); W.updateMatrixWorld(true);
    var b2 = new Box3().setFromObject(W); W.position.y -= b2.min.y;    /* 타이어 바닥이 y=0 (외장 기준 — 내장은 크기 계산에 포함하지 않음) */
    var mats = matsAll;
    m.traverse(function (n) {
      if (!n.isMesh) return; var mt = n.material, nm = (mt.name || '').trim();
      if (nm === 'Car Paint') {
        if (!body) { body = new MeshPhysicalMaterial({ color: cur.c, metalness: 0.05, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.03, iridescence: 0, iridescenceIOR: 1.4, envMapIntensity: 1.05 }); body.name = 'Car Paint'; }
        n.material = body; mats[nm] = null;
      } else {      /* 차체 외 재질은 GLB 원본 그대로 */
        mats[nm] = mt;
        if (nm === 'Glass') { mt.envMap = env; mt.envMapIntensity = 0.3; mt.metalness = 0.25; mt.roughness = 0.04; mt.transparent = true; mt.opacity = 0.42; mt.depthWrite = false; n.renderOrder = 2; }   /* 창유리: 반투명 틴트 → 실내가 비쳐 보임 */
        else if (/glass/i.test(nm)) { mt.envMap = env; mt.envMapIntensity = 0.3; }
        if (mt.transparent) { n.renderOrder = 2; mt.depthWrite = false; }
      }
      n.frustumCulled = true;
    });
    car.add(W);
    /* 실내(별도 메시, GLB): 외장 비율·형상은 건드리지 않고 같은 묶음 W 에 추가 */
    if (o.interData) {
      var ib = atob(o.interData), inn = ib.length, iu = new Uint8Array(inn); for (var q = 0; q < inn; q++) iu[q] = ib.charCodeAt(q);
      loader.parse(iu.buffer, '', function (ig) {
        ig.scene.traverse(function (n) {
          if (!n.isMesh) return; var mt = n.material; mt.envMap = env; mt.envMapIntensity = 0.75; n.frustumCulled = true;
        });
        W.add(ig.scene);
        var lamp = new PointLight(0xffffff, 2.4, 3.2, 1.6); lamp.position.set(0.33, 1.45, -0.15); W.add(lamp);   /* 약한 실내 보조광(바깥 면에는 영향 없음) */
        interior = ig.scene; kick();
      }, function () { /* 실내 로드 실패해도 외장은 그대로 표시 */ });
    }
    shadow = new Mesh(new PlaneGeometry(3.3, 6.6), new MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false, opacity: 0.55 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.012; shadow.renderOrder = -1; root.add(shadow);
    shadow.rotation.order = 'YXZ'; shadow.rotation.set(-Math.PI / 2, 0, 0);
    loaded = true; applyBody(); kick(); o.onReady && o.onReady();
  }
  if (raw) loader.parse(raw, '', onGltf, function () { o.onError && o.onError('parse'); });
  else loader.load(o.glb, onGltf, function (p) { o.onProgress && p.total && o.onProgress(p.loaded / p.total); }, function () { o.onError && o.onError('load'); });

  return {
    setColor: function (hex, fin, instant) {
      var F = FIN[fin] || FIN.gloss, c1 = new Color(hex);
      if (instant || !loaded) { cur.c.copy(c1); cur.m = F.metalness; cur.r = F.roughness; cur.i = F.irid; applyBody(); kick(); return; }
      tw = { t0: performance.now(), d: 520, c0: cur.c.clone(), c1: c1, m0: cur.m, m1: F.metalness, r0: cur.r, r1: F.roughness, i0: cur.i, i1: F.irid }; kick();
    },
    state: function () { return { interior: !!interior, loaded: loaded, yaw: yaw, tris: renderer.info.render.triangles, calls: renderer.info.render.calls, dpr: renderer.getPixelRatio(), body: body ? '#' + body.color.getHexString() : null, geoms: renderer.info.memory.geometries, mats: (function () { var r = {}; for (var k in matsAll) if (matsAll[k]) r[k] = '#' + matsAll[k].color.getHexString(); if (body) r['Car Paint'] = '#' + body.color.getHexString(); return r; })(), tex: renderer.info.memory.textures }; },
    setYaw: function (d) { yaw = yawT = MathUtils.degToRad(d); intro = 1; kick(); },
    dispose: function () { alive = false; renderer.dispose(); }
  };
}
window.PX_CS3D = { start: start };
