import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03;
      a *= 0.5;
    }
    return v;
  }

  // Soft vertical aurora curtain rising smoothly from a gentle undulating base
  float curtain(vec2 uv, float t, float baseY, float speed, float scale, float offset) {
    float fold =
      sin(uv.x * scale + t * speed + offset) * 0.065 +
      (fbm(vec2(uv.x * 2.1 + t * speed * 0.4, offset)) - 0.5) * 0.14;
    float y = uv.y - (baseY + fold);

    // Soft bottom fade in (no hard wire edge) + long translucent vertical tail upward
    float fadeIn = smoothstep(-0.08, 0.03, y);
    float fadeOut = exp(-max(y, 0.0) * 3.1);
    float verticalMask = fadeIn * fadeOut;

    // Fine vertical shimmer streaks drifting gently sideways
    float streaks = 0.48 + 0.52 * fbm(vec2(uv.x * 13.0 - t * speed * 0.25 + offset, y * 0.65));
    float softBand = fbm(vec2(uv.x * 3.8 + t * 0.07 + offset, y * 1.1));

    return verticalMask * streaks * (0.55 + 0.65 * softBand);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float t = u_time;

    // Calm dark night gradient matching #131B2B family
    vec3 col = mix(vec3(0.025, 0.042, 0.065), vec3(0.055, 0.095, 0.135), uv.y);

    // Layered soft sweeping curtains
    float c1 = curtain(uv, t, 0.34,  0.22, 3.2, 0.5);
    float c2 = curtain(uv, t, 0.46, -0.18, 2.7, 2.4);
    float c3 = curtain(uv, t, 0.26,  0.15, 4.1, 4.8);

    vec3 teal      = vec3(0.11, 0.56, 0.55);
    vec3 seafoam   = vec3(0.45, 0.80, 0.72);
    vec3 steelBlue = vec3(0.24, 0.46, 0.62);

    // Height tint: warmer seafoam near lower curtain, deeper teal/blue rising higher
    vec3 tint1 = mix(seafoam, teal, smoothstep(0.28, 0.78, uv.y));
    vec3 tint2 = mix(teal, steelBlue, smoothstep(0.38, 0.90, uv.y));

    col += tint1 * c1 * 0.58;
    col += tint2 * c2 * 0.50;
    col += seafoam * c3 * 0.26;

    // Subtle dithering grain to keep gradients silky smooth
    col += (hash(gl_FragCoord.xy + fract(t * 0.1)) - 0.5) * 0.018;

    // Gentle bottom vignette for crisp text readability
    col *= 0.42 + 0.58 * smoothstep(0.0, 0.34, uv.y);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function AuroraBeamBackground({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
    };

    const draw = (seconds) => {
      gl.uniform1f(timeLoc, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    resize();

    if (prefersReduced) {
      draw(2.0);
    } else {
      const start = performance.now();
      const loop = (now) => {
        draw((now - start) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      if (prefersReduced) draw(2.0);
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full ${className}`}
    />
  );
}

export default AuroraBeamBackground;
