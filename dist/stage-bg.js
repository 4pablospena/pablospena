/* Fondo de la portada: membranas de luz hechas de grano, detrás de la palabra y del retrato.
   Comparte reloj con las palabras (15 s, 3 s cada una): en cada cambio de palabra los filamentos
   fluyen hasta un dibujo distinto, con un velo de polvo suave. Para quitarlo: este archivo, el <canvas> y su CSS. */
(() => {
  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('.stage-flow');
  const word = document.querySelector('.stage-word span');
  const gl = canvas?.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl || !word) return;

  const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
  const fragment = `
  precision highp float;
  uniform vec2 res;
  uniform float time, from, to, morph, burst, grain, wide;

  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + 19.19)); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
  }
  float fbm(vec2 p) { return .57 * noise(p) + .29 * noise(p * 2.03 + 7.1) + .14 * noise(p * 4.01 + 3.7); }

  /* Celdas animadas: los bordes dan los filamentos y los vértices, los nudos de luz */
  vec3 cells(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec3 d = vec3(8.);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(x, y), h = mix(hash2(i + g + from * 17.), hash2(i + g + to * 17.), morph);
      vec2 r = g + .5 + .42 * sin(time * (.11 + .12 * h.x) + 6.2831 * h) - f;
      float l = length(r);
      if (l < d.x) d = vec3(l, d.x, d.y); else if (l < d.y) d = vec3(d.x, l, d.y); else if (l < d.z) d.z = l;
    }
    return d;
  }

  float thread(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)); }

  void main() {
    vec2 px = gl_FragCoord.xy;
    vec2 uv = px / res; uv.y = 1. - uv.y;               /* 0,0 arriba a la izquierda */
    vec2 dust = floor(px / grain);
    float g = hash(dust);                               /* grano quieto: no parpadea */
    float g2 = hash(dust.yx + 7.3);
    float turn = (from + morph * mod(to - from + 5., 5.)) * 1.2566;
    vec2 drift = vec2(cos(turn), sin(turn)) * 1.1;       /* gira con cada cambio, sin saltos */

    vec2 p = px / min(res.x, res.y) * 1.9;
    vec2 flow = vec2(fbm(p * .9 + drift + time * .03), fbm(p * .9 - drift + 5.2 - time * .027)) - .5;
    vec2 q = p + flow * 1.25 + (vec2(g, g2) - .5) * (.05 + burst * .12);   /* el polvo se dispersa */
    vec3 d = cells(q);

    float edge = d.y - d.x;
    float alive = smoothstep(.28, .72, fbm(p * .75 + drift * 1.4 + time * .06));
    float core = exp(-edge * edge * 620.) * (.25 + .75 * alive);
    float glow = exp(-edge * 9.) * alive;
    float node = exp(-(d.z - d.x) * 7.) * alive;
    float haze = smoothstep(.35, .85, fbm(p * 1.4 - flow * 2. + drift));
    float light = core * .85 + glow * .34 + node * .75 + haze * .11;
    light = mix(light, .14 + haze * .2 + light * .5, burst * .4);            /* velo suave en el cambio */

    /* Hilos finos que aparecen solo mientras se recompone */
    vec2 asp = res / min(res.x, res.y), at = px / min(res.x, res.y);
    for (int k = 0; k < 3; k++) {
      float n = float(k) + from * 7., m = float(k) + to * 7.;
      float l = thread(at, mix(hash2(vec2(n, 2.)), hash2(vec2(m, 2.)), morph) * asp, mix(hash2(vec2(n, 9.)), hash2(vec2(m, 9.)), morph) * asp);
      light += burst * .06 * (1. - smoothstep(0., 1.6 / min(res.x, res.y), l));
    }

    /* Grano: una parte es luz continua y otra partículas sueltas */
    float speck = step(g2, light * .9);
    light = light * (.62 + .5 * g) + speck * .2 * (.4 + light) + (g - .5) * .035;

    /* Calma donde hay texto y tras la cara; escritorio y móvil se apoyan en zonas distintas */
    float sides = smoothstep(.16, .34, abs(uv.x - .5));
    float low = smoothstep(.36, .54, uv.y);
    float calm = mix(1. - .8 * smoothstep(.45, .7, uv.y), 1. - .84 * sides * low, wide);
    calm *= 1. - .3 * (1. - smoothstep(.1, .3, uv.y));                  /* banda de la palabra */
    calm *= mix(.45, 1., smoothstep(.08, .34, length((uv - vec2(.5, .42)) * vec2(res.x / res.y, 1.))));
    float body = length((uv - vec2(.5, .92)) * vec2(res.x / res.y * 1.0, .9));
    calm *= mix(1., mix(.12, 1., smoothstep(.3, .52, body)), wide);        /* nada se transparenta por los hombros */
    calm *= 1. - smoothstep(.82, 1., uv.y);                              /* se funde con el pie */
    calm *= mix(.3, 1., smoothstep(.04, .15, uv.y));                     /* nombre e idioma */
    if (wide < .5 && res.x > res.y * 1.3) calm *= mix(.25, 1., smoothstep(.44, .62, uv.x));   /* móvil tumbado: titular */
    light = clamp(light * calm, 0., 1.) * .52;          /* segundo plano: acompaña, no compite */

    vec3 col = mix(vec3(.149, .133, .114), vec3(.49, .416, .306), smoothstep(.02, .34, light));
    col = mix(col, vec3(.941, .784, .576), smoothstep(.3, .72, light));
    col = mix(col, vec3(1., .941, .824), smoothstep(.72, 1., light));
    float a = smoothstep(0., .62, light) * .92;
    gl_FragColor = vec4(col * a, a);
  }`;

  const names = ['res', 'time', 'from', 'to', 'morph', 'burst', 'grain', 'wide'];
  let uniform;
  function setup() {
    const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    uniform = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(program, n)]));
    document.documentElement.classList.add('stage-flow-on');
    return true;
  }
  if (!setup()) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = x => x * x * (3 - 2 * x);
  let ratio = 1, visible = true, lost = false, last = 0, moving = false;

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    /* Tope de 2 Mpx: en pantallas densas y grandes el coste no crece sin límite */
    ratio = Math.min(devicePixelRatio || 1, w < 1001 ? 1.25 : 1.5, Math.sqrt(2e6 / (w * h)));
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  }

  function draw() {
    const clock = still.matches ? 1500 : (word.getAnimations()[0]?.currentTime ?? 1500);
    /* Cada cambio dura 1,8 s y queda centrado en el relevo de palabra (900 ms antes y después) */
    const u = (clock + 900) % 15000, slot = Math.floor(u / 3000), k = Math.min(1, (u % 3000) / 1800);
    const morph = still.matches ? 1 : ease(ease(k));
    const burst = still.matches ? 0 : Math.sin(Math.PI * k) ** 2;
    moving = k < 1;
    gl.uniform2f(uniform.res, canvas.width, canvas.height);
    gl.uniform1f(uniform.time, clock / 1000);
    gl.uniform1f(uniform.from, (slot + 4) % 5);
    gl.uniform1f(uniform.to, slot);
    gl.uniform1f(uniform.morph, morph);
    gl.uniform1f(uniform.burst, burst);
    gl.uniform1f(uniform.grain, Math.max(1, ratio));
    gl.uniform1f(uniform.wide, canvas.clientWidth > 1000 ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* 30 fps en reposo y 60 durante el cambio en escritorio; se detiene fuera de vista o con un panel abierto */
  function loop(now) {
    requestAnimationFrame(loop);
    if (now - last < (moving && canvas.clientWidth > 1000 ? 14 : 32) || !visible || lost || still.matches || document.querySelector('dialog[open]')) return;
    last = now;
    draw();
  }

  /* Si el navegador libera la gráfica vuelven los destellos, en fase con las palabras, hasta recuperarla */
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    document.documentElement.classList.remove('stage-flow-on');
    const streak = document.querySelector('.stage-light')?.getAnimations()[0];
    const clock = word.getAnimations()[0];
    if (streak && clock) streak.currentTime = clock.currentTime;
  });
  canvas.addEventListener('webglcontextrestored', () => { if (setup()) { lost = false; resize(); } });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);
  still.addEventListener('change', draw);
  requestAnimationFrame(loop);
})();
