/* Animated hero portrait: the head and eyes follow the pointer, with blinking and small lip movement.
   The <img> stays visible if WebGL is unavailable or the visitor prefers reduced motion. */
(() => {
  const box = document.getElementById('hero-portrait');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Timing, in milliseconds
  const BLINK_MIN = 2200, BLINK_SPREAD = 3200;   // wait between blinks
  const LIPS_MIN = 5000, LIPS_SPREAD = 4000;     // wait between lip movements
  const IDLE_AFTER = 2500;                       // pointer at rest before the head sways by itself

  // Image size; every face coordinate in the shader is in these pixels
  const W = 720, H = 1100;

  const VERT = `attribute vec2 a; varying vec2 v;
    void main(){ v = vec2((a.x+1.)*360., (1.-a.y)*550.); gl_Position = vec4(a,0,1); }`;

  const FRAG = `precision highp float; varying vec2 v; uniform sampler2D t;
    uniform vec2 turn, gaze; uniform float blink, talk, smile, breath;
    vec4 px(vec2 q){ return texture2D(t, q/vec2(720.,1100.)); }
    void main(){
      vec2 q = v;
      q.y += breath*smoothstep(700.,900.,v.y);
      // head turn: the outline moves very little and the features inside the face move more,
      // which reads as a turn without stretching the neck
      float w = 1.-smoothstep(580.,920.,v.y);          // long, gentle blend into the shoulders
      vec2 f = (v-vec2(362.,430.))/vec2(175.,255.);
      float face = 1.-smoothstep(.15,1.,length(f));
      vec2 n = (v-vec2(362.,465.))/vec2(55.,80.);
      float nose = exp(-dot(n,n));
      q -= turn*(vec2(5.,3.)*w + vec2(9.,6.)*face + vec2(4.,2.)*nose);
      // mouth: a smile lifts the corners, talking drops the lower lip
      float mx = (q.x-360.)/72.; float wx = max(0.,1.-mx*mx);
      float dy = (q.y-566.)/22.;
      q.y += smile*7.*mx*mx*exp(-dy*dy)*step(abs(mx),1.5);
      float line = 567.-6.*mx*mx, open = talk*11.*wx, dark = 0.;
      if (q.y > line) {
        float f = 1.-smoothstep(line+28., line+80., q.y);
        if (q.y < line+open) dark = 1.; else q.y -= open*f;
      }
      // eyes: gaze, and a lid made from the skin just above each eye
      float lid = 0., lash = 0.; vec2 skin = q;
      for (int i=0;i<2;i++) {
        vec2 c = i==0 ? vec2(273.,374.) : vec2(448.,373.); vec2 o = q-c;
        float ins = 1.-smoothstep(.45,1.,length(o/vec2(30.,11.)));
        float dx = o.x/41.;
        if (abs(dx) < 1. && blink > .02) {
          float s = sqrt(1.-dx*dx), top = -15.*s, ly = mix(top, 12.*s, blink);
          if (o.y > top-3. && o.y < ly) {
            float k = clamp((o.y-top+3.)/max(1.,ly-top+3.),0.,1.);
            skin = vec2(q.x, c.y-24.+k*7.);
            lid = smoothstep(1.,.82,abs(dx))*smoothstep(top-3.,top+1.,o.y);
          }
          lash = max(lash, blink*(1.-smoothstep(1.,3.5,abs(o.y-ly)))*smoothstep(1.,.7,abs(dx)));
        }
        q -= gaze*vec2(7.,3.)*ins;
      }
      vec4 col = px(q);
      col.rgb = mix(col.rgb, px(skin).rgb*.95, lid);
      col.rgb = mix(col.rgb, vec3(.13,.07,.05), lash*.85);
      col.rgb = mix(col.rgb, vec3(.22,.07,.06), dark*.9);
      gl_FragColor = vec4(col.rgb*col.a, col.a);
    }`;

  const image = new Image();
  image.onload = start;
  image.src = 'portrait.webp';

  function start() {
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true });
    if (!gl) return;

    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

    const u = {};
    ['turn','gaze','blink','talk','smile','breath'].forEach(n => u[n] = gl.getUniformLocation(prog, n));

    const still = box.querySelector('img');
    still.replaceWith(canvas);
    canvas.addEventListener('webglcontextlost', () => canvas.replaceWith(still));

    let tx = 0, ty = 0, cx = 0, cy = 0, moved = -1e4, hover = false, blinkAt = 1500, lipsAt = 3500;
    addEventListener('pointermove', e => {
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 3;
      tx = Math.tanh(x / 350); ty = Math.tanh(y / 300);
      moved = performance.now();
      hover = Math.abs(x) < r.width / 2 && e.clientY > r.top && e.clientY < r.bottom;
    }, { passive: true });

    // Small network around the head, in the theme's accent colour
    const net = document.createElement('canvas');
    net.width = 460; net.height = 520; net.className = 'portrait-net';
    net.setAttribute('aria-hidden', 'true');
    box.prepend(net);
    const ctx = net.getContext('2d');
    // Nodes on an ellipse around the head (open at the bottom), placed the same way on every visit
    const NODES = Array.from({ length: 28 }, (_, i) => {
      const angle = Math.PI * (.86 + 1.28 * ((i * .618034) % 1));
      const spread = (i * .754877) % 1;
      return [230 + Math.cos(angle) * (158 + spread * 62), 215 + Math.sin(angle) * (170 + spread * 34), 1.4 + (i % 3) * .7];
    });

    function drawNet(s) {
      const rgb = getComputedStyle(document.body).getPropertyValue('--accent-rgb').trim();
      const p = NODES.map(([x, y, r], i) => [x + Math.sin(s * .5 + i) * 7 - cx * 4 * r, y + Math.cos(s * .4 + i * 2) * 7 - cy * 3 * r, r]);
      ctx.clearRect(0, 0, net.width, net.height);
      for (let i = 0; i < p.length; i++) {
        for (let j = i + 1; j < p.length; j++) {
          const d = Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]);
          if (d > 90) continue;
          ctx.strokeStyle = `rgba(${rgb},${.34 * (1 - d / 90)})`;
          ctx.beginPath(); ctx.moveTo(p[i][0], p[i][1]); ctx.lineTo(p[j][0], p[j][1]); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${rgb},.75)`;
      p.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
    }

    function draw(t) {
      const s = t / 1000, idle = t - moved > IDLE_AFTER;
      const gx = idle ? Math.sin(s * .6) * .35 : tx, gy = idle ? Math.sin(s * .43) * .2 : ty;
      cx += (gx - cx) * .07; cy += (gy - cy) * .07;

      let blink = 0;
      const bt = t - blinkAt;
      if (bt > 0) {
        blink = bt < 70 ? bt / 70 : bt < 190 ? 1 - (bt - 70) / 120 : 0;
        if (bt > 190) blinkAt = t + BLINK_MIN + Math.random() * BLINK_SPREAD;
      }

      let talk = 0, smile = 0;
      const lt = t - lipsAt;
      if (lt > 0) {
        const env = Math.sin(Math.min(1, lt / 1400) * Math.PI);
        talk = env * Math.abs(Math.sin(lt / 110)) * .55; smile = env * .6;
        if (lt > 1400) lipsAt = t + (hover ? 900 : LIPS_MIN + Math.random() * LIPS_SPREAD);
      }
      if (hover) smile = Math.max(smile, .8);

      gl.uniform2f(u.turn, cx, cy);
      gl.uniform2f(u.gaze, gx * .9, gy * .9);
      gl.uniform1f(u.blink, blink);
      gl.uniform1f(u.talk, talk);
      gl.uniform1f(u.smile, smile);
      gl.uniform1f(u.breath, Math.sin(s * 1.6) * 2.5);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      drawNet(s);
    }

    draw(0);   // paint once, so the portrait is there before it scrolls into view

    // Only animate while the portrait is on screen
    let frame = 0;
    const loop = t => { draw(t); frame = requestAnimationFrame(loop); };
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    }).observe(box);
  }
})();
