/* Retrato en movimiento: un gesto por cada cambio de la palabra de fondo, con su mismo reloj de 15 s.
   El vídeo lleva el color arriba y la transparencia abajo (vale para todos los navegadores) y se compone
   en un <canvas>. Sin WebGL, con movimiento reducido o si no deja reproducir, se queda la foto fija. */
(() => {
  const surface = document.querySelector('.hero .portrait-surface');
  const photo = surface?.querySelector('.portrait');
  const word = document.querySelector('.stage-word span');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!photo || !word || still.matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'portrait';
  canvas.width = 1014;
  canvas.height = 962;
  const gl = canvas.getContext('webgl', { antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return;

  const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 uv; void main() { uv = vec2(p.x, -p.y) * .5 + .5; gl_Position = vec4(p, 0., 1.); }'));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, 'precision mediump float; uniform sampler2D frame; varying vec2 uv; void main() { float a = texture2D(frame, vec2(uv.x, uv.y * .5 + .5)).r; gl_FragColor = vec4(min(texture2D(frame, vec2(uv.x, uv.y * .5)).rgb, vec3(a)), a); }'));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(side => gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const video = document.createElement('video');
  video.muted = video.loop = video.playsInline = true;
  video.preload = 'auto';

  let visible = true, lost = false, failed = false, shown = -1;
  const show = live => { canvas.hidden = !live; photo.style.visibility = live ? 'hidden' : ''; };

  function tick() {
    if (failed) return;
    requestAnimationFrame(tick);
    if (lost || still.matches || !visible || document.hidden || document.querySelector('dialog[open]')) { video.pause(); return; }
    /* Si no deja reproducir (ahorro de batería), no se insiste */
    if (video.paused) video.play().catch(error => { if (error.name !== 'AbortError') { failed = true; show(false); } });
    if (video.readyState < 2 || video.seeking) return;
    /* Si el vídeo se separa del reloj de las palabras, se recoloca; a ser posible en una pausa, sin cortar el gesto.
       El vídeo empieza 2 s después que el reloj */
    const words = word.getAnimations()[0]?.currentTime ?? 0;
    const clock = ((words + 13000) % 15000) / 1000;
    const gap = Math.abs(video.currentTime - clock), drift = Math.min(gap, 15 - gap);
    const hold = words % 3000 > 1950 && words % 3000 < 2300;
    if (drift > .5 || (hold && drift > .04)) { video.currentTime = clock; return; }
    const index = Math.floor(video.currentTime * 24);   /* el vídeo va a 24 fps: no se sube dos veces el mismo fotograma */
    if (index === shown) return;
    shown = index;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (canvas.hidden) show(true);
  }

  canvas.hidden = true;
  surface.append(canvas);
  canvas.addEventListener('webglcontextlost', () => { lost = true; show(false); });
  still.addEventListener('change', () => show(false));
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(surface);
  /* El vídeo no compite con la carga de la foto */
  /* Entero en memoria: saltar dentro del vídeo no depende de que el servidor admita peticiones por tramos */
  const start = async () => {
    const response = await fetch('/assets/pablo-motion.mp4?v=5').catch(() => null);
    if (!response?.ok) return;
    video.src = URL.createObjectURL(new Blob([await response.arrayBuffer()], { type: 'video/mp4' }));
    requestAnimationFrame(tick);
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
})();
