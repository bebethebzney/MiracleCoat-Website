/* V272 Technology — STRETCH / TACK / PERFECTION 통합 섹션용 WebGL2 배경 (Astragal 구조 기반, 독립 모듈).
   · 이 섹션의 .bt 래퍼 안의 canvas 한 장만 그린다(세 카드가 같은 배경을 공유). 사이트 전역/다른 섹션과 무관.
   · 셰이더/파라미터는 제공된 값 그대로. 팔레트·설정은 CONFIG 에서만 바꾼다.
   · 화면 밖/탭 비활성 시 렌더 중지, DPR 최대 1, 모바일은 렌더 해상도를 낮춰 부하 제한, prefers-reduced-motion 이면 정지 프레임 1장.
   · WebGL2 미지원/오류 시 래퍼의 CSS 정적 그라디언트가 그대로 보인다(.no-gl). */
window.TechWGL = (function () {
  'use strict';
  var CONFIG = { bgColor: '#051013', colorA: '#0a2228', colorB: '#145059', colorC: '#4fa0aa', colorD: '#e3f5f7',
    scale: 1.05, speed: 0.33, roughness: 0.52, lacunarity: 2.05, pitch: 10.8, turn: 0.35, level: 0.12, barWidth: 0.36, barLift: 0.42,
    paneField: 0.32, contrast: 1.06, midpoint: 0.5, glow: 0.08, sink: 0.11, grain: 0, grainAnim: 0, dither: 0.98, vignette: 0.19,
    cursor: 1, pointerRadius: 0.95, pointerBend: 2.33, pointerStrength: 0, parallax: 0.068, maxDpr: 1 };
  var VERT = '#version 300 es\nvoid main() {\n  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);\n  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);\n}';
  var FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform vec2  iResolution;
uniform float iTime;
uniform vec2  iMouse;
uniform vec2  iMouseVel;
uniform vec2  iMouseWake;
uniform vec3  uBgColor, uColorA, uColorB, uColorC, uColorD;
uniform float uScale, uSpeed, uRoughness, uLacunarity;
uniform float uPitch, uTurn, uLevel, uBarWidth, uBarLift, uPaneField;
uniform float uContrast, uMidpoint, uGlow, uSink;
uniform float uGrain, uDither, uVignette;
uniform float uPointerRadius, uPointerBend, uPointerStrength, uParallax;
#define TRAIL_TAPS 6
#define OCTAVES 3
#define WAVES 5
#define PI 3.14159265359
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float snoise(vec2 p) {
  const float K1 = 0.366025404, K2 = 0.211324865;
  vec2 i = floor(p + (p.x + p.y) * K1);
  vec2 a = p - i + (i.x + i.y) * K2;
  float m = step(a.y, a.x);
  vec2 o = vec2(m, 1.0 - m);
  vec2 b = a - o + K2;
  vec2 c = a - 1.0 + 2.0 * K2;
  vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
  vec3 n = h * h * h * h * vec3(dot(a, hash2(i)), dot(b, hash2(i + o)), dot(c, hash2(i + 1.0)));
  return dot(n, vec3(70.0));
}
float fbm(vec2 p) {
  float v = 0.0, amp = 0.5;
  for (int i = 0; i < OCTAVES; i++) {
    v += amp * snoise(p);
    p *= uLacunarity;
    amp *= uRoughness;
  }
  return v;
}
float trail(vec2 uv, float radius) {
  vec2 wob = vec2(snoise(uv * 1.7 + vec2(0.0, iTime * 0.05)),
                  snoise(uv * 1.7 + vec2(4.3, -iTime * 0.04)));
  uv += wob * radius * 0.20;
  float a = 0.0, wsum = 0.0;
  float r2 = max(1e-4, radius * radius);
  for (int i = 0; i < TRAIL_TAPS; i++) {
    float k = float(i) / float(TRAIL_TAPS - 1);
    vec2 c = mix(iMouseWake, iMouse, k);
    vec2 dd = uv - c;
    float w = mix(0.30, 1.0, k);
    a += w * exp(-dot(dd, dd) / r2);
    wsum += w;
  }
  return a / wsum;
}
vec3 ramp4(float t) {
  vec3 c = mix(uColorA, uColorB, smoothstep(0.00, 0.36, t));
  c = mix(c, uColorC, smoothstep(0.32, 0.70, t));
  c = mix(c, uColorD, smoothstep(0.66, 1.00, t));
  return c;
}
float triDither(vec2 fc) {
  float a = fract(sin(dot(fc, vec2(12.9898, 78.233))) * 43758.5453);
  float b = fract(sin(dot(fc + 17.0, vec2(12.9898, 78.233))) * 43758.5453);
  return (a + b - 1.0) / 255.0;
}
float quasi(vec2 p, float t, float bend) {
  float v = 0.0;
  for (int i = 0; i < WAVES; i++) {
    float a = float(i) * PI / float(WAVES) + t * uTurn * 0.05;
    vec2 k = vec2(cos(a), sin(a));
    v += cos(dot(k, p) * uPitch + bend * (0.6 + 0.4 * float(i)));
  }
  return v / float(WAVES);
}
uniform float uGrainAnim;
float houseGrain(vec2 fc) {
  uvec2 q = uvec2(fc) * uvec2(1597334677u, 3812015801u)
          + uint(floor(iTime * 24.0 * uGrainAnim)) * 2654435769u;
  uint n = q.x ^ q.y; n = n * 1664525u + 1013904223u; n ^= n >> 16u; n *= 2246822519u; n ^= n >> 13u;
  float a = float(n & 0xffffu) / 65535.0;
  n *= 3266489917u; n ^= n >> 16u;
  float b = float(n & 0xffffu) / 65535.0;
  return a + b - 1.0;
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * iResolution) / iResolution.y;
  float t = iTime * uSpeed;
  vec2 d = uv - iMouse;
  float near = exp(-dot(d, d) / max(1e-4, uPointerRadius * uPointerRadius));
  float tr = trail(uv, uPointerRadius);
  vec2 p = (uv - iMouse * uParallax) * uScale + d * near * uPointerStrength * 0.5;
  float v = quasi(p, t, tr * uPointerBend);
  float g = max(fwidth(v), 1e-4);
  float bar = 1.0 - smoothstep(uBarWidth * g * 6.0, (uBarWidth + 0.35) * g * 12.0, abs(v - uLevel));
  float pane = fbm(p * 0.55 + vec2(0.0, t * 0.07)) * 0.5 + 0.5;
  float f = 0.30 + pane * uPaneField + bar * uBarLift * 0.55;
  f = clamp((f - uMidpoint) * uContrast + 0.5, 0.0, 1.0);
  vec3 col = ramp4(f);
  col += uColorD * uGlow * bar * (0.35 + 0.65 * pane);
  col = mix(uBgColor, col, smoothstep(0.0, max(0.01, uSink), f) * 0.90 + 0.10);
  col *= 1.0 - uVignette * dot(uv, uv);
  { float hgL = clamp(dot(col, vec3(0.299, 0.587, 0.114)), 0.0, 1.0);
    col += houseGrain(gl_FragCoord.xy) * uGrain * mix(1.0, 4.0 * hgL * (1.0 - hgL), 0.6); }
  col += triDither(gl_FragCoord.xy) * uDither;
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;
  function hex(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }

  function mount(box, canvas, opts) {
    opts = opts || {};
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var gl = null;
    try { gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) {}
    if (!gl) { box.classList.add('no-gl'); return null; }
    function compile(type, src) { var sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); return sh; }
    var program;
    try {
      program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    } catch (e) { box.classList.add('no-gl'); return null; }
    gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
    var LOC = {}, loc = function (n) { return n in LOC ? LOC[n] : (LOC[n] = gl.getUniformLocation(program, n)); };
    var u1 = function (n, v) { gl.uniform1f(loc(n), v); }, u2 = function (n, x, y) { gl.uniform2f(loc(n), x, y); },
        u3 = function (n, h) { var c = hex(h); gl.uniform3f(loc(n), c[0], c[1], c[2]); };
    var C = CONFIG;
    u3('uBgColor', C.bgColor); u3('uColorA', C.colorA); u3('uColorB', C.colorB); u3('uColorC', C.colorC); u3('uColorD', C.colorD);
    u1('uScale', C.scale); u1('uSpeed', C.speed); u1('uRoughness', C.roughness); u1('uLacunarity', C.lacunarity); u1('uPitch', C.pitch);
    u1('uTurn', C.turn); u1('uLevel', C.level); u1('uBarWidth', C.barWidth); u1('uBarLift', C.barLift); u1('uPaneField', C.paneField);
    u1('uContrast', C.contrast); u1('uMidpoint', C.midpoint); u1('uGlow', C.glow); u1('uSink', C.sink); u1('uGrain', C.grain);
    u1('uGrainAnim', C.grainAnim); u1('uDither', C.dither); u1('uVignette', C.vignette); u1('uPointerRadius', C.pointerRadius);
    u1('uPointerBend', C.pointerBend); u1('uPointerStrength', C.pointerStrength); u1('uParallax', C.parallax);

    /* 해상도: DPR ≤ 1, 모바일/큰 면적은 렌더 해상도를 낮춰 부하 제한(CSS 로 늘려서 표시) */
    function resize() {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, C.maxDpr);
      var k = innerWidth < 900 ? 0.7 : 1, w = r.width * dpr * k, h = r.height * dpr * k, px = w * h, cap = 1.6e6;
      if (px > cap) { var s = Math.sqrt(cap / px); w *= s; h *= s; }
      w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); u2('iResolution', w, h);
    }
    var m = { x: 0, y: 0, ax: 0, ay: 0, wx: 0, wy: 0, tx: 0, ty: 0 };
    function aim(e) {
      if (reduce || !C.cursor || e.pointerType === 'touch') return;
      var r = canvas.getBoundingClientRect(); if (!r.width) return;
      m.tx = ((e.clientX - r.left) / r.width - 0.5) * (r.width / r.height);
      m.ty = 0.5 - (e.clientY - r.top) / r.height;
    }
    addEventListener('pointermove', aim, { passive: true });
    addEventListener('pointerdown', aim, { passive: true });
    new ResizeObserver(function () { resize(); if (reduce || !running) draw(); }).observe(canvas);

    var clock = reduce ? 3.0 + (opts.t0||0) : (opts.t0||0), prevT = performance.now(), visible = false, running = false, raf = 0;
    function draw() {
      u1('iTime', clock); u2('iMouse', m.x, m.y); u2('iMouseVel', m.ax - m.x, m.ay - m.y); u2('iMouseWake', m.wx, m.wy);
      gl.drawArrays(gl.TRIANGLES, 0, 3); box.classList.add('is-ready');
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var rawMs = now - prevT; prevT = now;
      if (!visible || document.hidden) return;
      var ms = rawMs > 50 ? 50 : rawMs < 4.167 ? 4.167 : rawMs, s = ms > 36.7 ? 2.2 : ms * 0.06;
      clock += ms * 0.001;
      var kL = 0.105 * s, kB = 0.043 * s, kW = 0.017 * s;
      m.ax += (m.tx - m.ax) * kL; m.ay += (m.ty - m.ay) * kL;
      m.x += (m.ax - m.x) * kB; m.y += (m.ay - m.y) * kB;
      m.wx += (m.x - m.wx) * kW; m.wy += (m.y - m.wy) * kW;
      draw();
    }
    resize(); draw();
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); box.classList.remove('is-ready'); box.classList.add('no-gl'); if (raf) cancelAnimationFrame(raf); running = false; });
    if (!reduce) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !running) { running = true; prevT = performance.now(); raf = requestAnimationFrame(frame); } }, { threshold: 0 }).observe(canvas);
    }
    return { gl: gl, draw: draw, config: CONFIG };
  }

  /* 등장 모션: 스프링 캐스케이드(tension 220 / friction 26, 질량 1) — 섹션이 화면에 들어올 때 한 번 */
  function rise(section, nodes, o) {
    o = o || {}; var STEP = o.step || 90, FROM = o.from || 22, T = 220, F = 26, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.classList.add('is-armed');
    function rest(el) { el.style.transform = ''; el.style.opacity = '1'; el.style.willChange = ''; }
    function one(el, delay) {
      el.style.opacity = '0'; el.style.transform = 'translate3d(0,' + FROM + 'px,0)'; el.style.willChange = 'transform, opacity';
      if (reduce) { setTimeout(function () { rest(el); }, 0); return; }
      var x = FROM, v = 0, last = null;
      function f(now) {
        if (last === null) last = now;
        var dt = Math.min((now - last) / 1000, 0.064); last = now;
        var n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
        for (var i = 0; i < n; i++) { var a = (-T * x - F * v); v += a * h; x += v * h; }
        el.style.transform = 'translate3d(0,' + x.toFixed(3) + 'px,0)'; el.style.opacity = String(Math.max(0, Math.min(1, 1 - x / FROM)));
        if (Math.abs(x) < 0.01 && Math.abs(v) < 0.01) return rest(el);
        requestAnimationFrame(f);
      }
      setTimeout(function () { requestAnimationFrame(f); }, delay);
    }
    if (reduce || !('IntersectionObserver' in window)) { nodes.forEach(rest); section.classList.remove('is-armed'); return; }
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      nodes.forEach(function (el, i) { one(el, i * STEP); });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    io.observe(o.trigger || nodes[0]);
  }
  return { mount: mount, rise: rise, CONFIG: CONFIG };
})();
