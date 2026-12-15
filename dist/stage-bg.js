/* Fondo de la portada: una cinta de luz ondulada, de hebras cálidas, que corre a la altura del cuello con un
   resplandor hacia arriba y polvo de estrellas. Comparte reloj con las palabras (15 s, 3 s cada una): en cada
   cambio las ondas se desplazan sin saltos. Para quitarlo: este archivo, el <canvas> y su CSS. */
(() => {
  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('.stage-flow');
  const word = document.querySelector('.stage-word span');
  const gl = canvas?.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl || !word) return;

  const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
  const fragment = `
  precision highp float;
  uniform vec2 res, ringC;
  uniform float time, from, to, morph, burst, grain, wide, ringR;

  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
  }
  float fbm(vec2 p) { return .57 * noise(p) + .29 * noise(p * 2.03 + 7.1) + .14 * noise(p * 4.01 + 3.7); }

  void main() {
    vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);    /* y hacia abajo */
    vec2 uv = px / res;
    vec2 dust = floor(gl_FragCoord.xy / grain);
    float g = hash(dust), g2 = hash(dust.yx + 7.3);              /* grano quieto: no parpadea */

    /* Cada cambio de palabra desplaza las ondas un quinto de vuelta; con fases enteras el ciclo de 15 s cierra sin saltos */
    float turn = (from + morph * mod(to - from + 5., 5.)) * 1.2566;
    vec2 drift = vec2(cos(turn), sin(turn)) * 1.3;
    float H = ringR;                                              /* alto de la foto en px */
    float yb = ringC.y * res.y + .13 * H;                         /* la cinta corre a la altura del cuello */
    float xs = uv.x * 5.027;
    float amp = H * .17 * (1. + .2 * burst);

    float wave = sin(xs + turn + time * .15) * .8 + sin(xs * 2.1 - turn * 2. + time * .1) * .22;
    float dm = (px.y - (yb + amp * wave)) / H;                    /* >0 por debajo de la cinta */

    /* Cinco hebras casi paralelas que se abren y cierran, con un tinte cálido distinto cada una */
    vec3 rgb = vec3(0.);
    for (int i = 0; i < 5; i++) {
      float k = float(i);
      float w = sin(xs + turn + time * .15 + k * .3) * .8 + sin(xs * 2.1 - turn * 2. + time * .1 + k * .2) * .22;
      float yk = yb + amp * w + H * (k - 2.) * .026 * (1. + .6 * sin(xs * 1.3 + turn));
      float d = (px.y - yk) / H;
      float body = .5 + .5 * sin(xs * 1.5 + k * 1.7 + turn * 3.);
      float line = exp(-d * d / .00005) + .45 * exp(-d * d / .0004);
      vec3 tint = clamp(vec3(1., .9, .74) + vec3(.07, .03, -.1) * sin(k * 2.1 + xs * 1.2 + turn), 0., 1.);
      rgb += tint * line * (.35 + .65 * body) * .62;
    }

    /* Resplandor: largo por encima de la cinta, corto por debajo, y más vivo hacia la derecha */
    float side = .5 + .6 * fbm(vec2(xs * .5, dm * 2.2) + drift + time * .03);
    float halo = dm < 0. ? exp(dm * 2.5) * .46 : exp(-dm * 15.) * .42;
    rgb += vec3(.82, .68, .52) * halo * side * (.6 + .5 * smoothstep(0., 1., uv.x));

    /* Polvo de estrellas, más visible dentro del resplandor */
    /* Dos capas a distinta velocidad (paralaje): derivan despacio hacia arriba a la derecha y titilan cada una a su ritmo */
    float stars = 0.;
    for (int i = 0; i < 2; i++) {
      float L = float(i);
      vec2 cell = floor((gl_FragCoord.xy - vec2(6. + 9. * L, 2.5 + 4. * L) * time * grain) / (grain * (1. + L)));
      float h = hash(cell + 11. + L * 40.);
      float on = step(.9968 - .0012 * L, h);
      stars += on * (.45 + .55 * fract(h * 331.)) * (.55 + .45 * sin(time * (1.1 + 2.6 * fract(h * 97.)) + 6.2832 * fract(h * 577.))) * (1. + .6 * L);
    }
    rgb += vec3(1., .94, .84) * stars * (.25 + 1.6 * halo);
    rgb *= .8 + .4 * g;

    /* Calma donde hay texto: nombre, palabra, columnas laterales y titular en móvil tumbado */
    float sides = smoothstep(.16, .34, abs(uv.x - .5));
    float calm = mix(.4, 1., smoothstep(.04, .15, uv.y));
    calm *= mix(1., 1. - .8 * sides * smoothstep(.5, .6, uv.y), wide);
    calm *= mix(.6, 1., smoothstep(.1, .24, uv.y));
    calm *= 1. - smoothstep(.82, 1., uv.y);
    if (wide < .5 && res.x > res.y * 1.3) calm *= mix(.25, 1., smoothstep(.44, .62, uv.x));
    rgb *= calm * .95;

    float a = clamp(max(rgb.r, max(rgb.g, rgb.b)), 0., 1.);
    gl_FragColor = vec4(rgb, a);
  }`;

  const names = ['res', 'time', 'from', 'to', 'morph', 'burst', 'grain', 'wide', 'ringR', 'ringC'];
  let uniform;
  function setup() {
    const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(program)); return false; }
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
  let ratio = 1, visible = true, lost = false, last = 0, moving = false, ring = [.5, .35, 300];

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    /* Tope de 2 Mpx: en pantallas densas y grandes el coste no crece sin límite */
    ratio = Math.min(devicePixelRatio || 1, w < 1001 ? 1.25 : 1.5, Math.sqrt(2e6 / (w * h)));
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    /* El halo se centra en la cabeza: un 32 % de la altura de la foto desde arriba */
    const c = canvas.getBoundingClientRect(), f = hero.querySelector('.portrait-surface')?.getBoundingClientRect();
    if (f && f.height) ring = [(f.left - c.left + f.width / 2) / c.width, (f.top - c.top + f.height * .32) / c.height, f.height * ratio];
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
    gl.uniform1f(uniform.ringR, ring[2]);
    gl.uniform2f(uniform.ringC, ring[0], ring[1]);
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
