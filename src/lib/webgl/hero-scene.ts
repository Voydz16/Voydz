import { figureFragment, fullscreenVertex, voidFragment } from "./shaders";

/** Values animated by GSAP and read every frame. */
export interface HeroSceneState {
  /** Camera fly-in progress, 0 → 1. */
  z: number;
  /** Void light intensity. */
  i: number;
  /** Index of the focused service word; drifts the void pattern. */
  w: number;
  /** Cross-fade from the figure to the void pattern. */
  a: number;
}

export interface HeroPose {
  /** Smoothed horizontal look, -1 → 1. */
  yaw: number;
  /** Smoothed vertical look, -1 → 1. */
  pitch: number;
}

export interface HeroScene {
  render(time: number, state: HeroSceneState, pose: HeroPose): void;
  /**
   * Trades a little sharpness for speed on slow devices, and wins it back
   * when frames are fast again. Never drops below one pixel per CSS pixel.
   */
  adapt(deltaMs: number): void;
  dispose(): void;
}

const UNIFORMS = ["R", "T", "Z", "I", "M", "W", "A", "yaw", "pit"] as const;
type UniformName = (typeof UNIFORMS)[number];

interface Program {
  program: WebGLProgram;
  u: Record<UniformName, WebGLUniformLocation | null>;
}

function compile(gl: WebGLRenderingContext, fragment: string): Program {
  const program = gl.createProgram();
  if (!program) throw new Error("Unable to create WebGL program");
  for (const [type, source] of [
    [gl.VERTEX_SHADER, fullscreenVertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Unable to create shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "a");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Shader failed to link");
  const u = {} as Program["u"];
  for (const name of UNIFORMS) u[name] = gl.getUniformLocation(program, name);
  return { program, u };
}

/** Returns null when WebGL is unavailable, so the poster image stays. */
export function createHeroScene(canvas: HTMLCanvasElement): HeroScene | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;

  let figure: Program;
  let field: Program;
  let buffer: WebGLBuffer | null;
  try {
    figure = compile(gl, figureFragment);
    field = compile(gl, voidFragment);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  } catch {
    return null;
  }

  /** Highest density rendered: the screen's own, up to 2× (Retina). */
  const maxDensity = () => Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
  /** Never render below 1 canvas pixel per CSS pixel, so the figure stays crisp. */
  const MIN_DENSITY = 1;
  /** Frames to ignore after start-up while shaders compile and the page settles. */
  const WARMUP_FRAMES = 90;
  /** How many frames to average before deciding. */
  const WINDOW = 45;
  /** Average frame times (ms) that trigger a step down or back up. */
  const SLOW_MS = 26;
  const FAST_MS = 15;
  /** Single frames longer than this (tab switch, GC, scroll jank) are ignored. */
  const SPIKE_MS = 100;

  let density = maxDensity();
  let warmup = WARMUP_FRAMES;
  let elapsed = 0;
  let frames = 0;

  const resize = () => {
    density = Math.min(density, maxDensity());
    const w = Math.round(canvas.clientWidth * density);
    const h = Math.round(canvas.clientHeight * density);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  return {
    render(t, st, pose) {
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (st.a < 1) {
        const { program, u } = figure;
        gl.useProgram(program);
        gl.uniform2f(u.R, canvas.width, canvas.height);
        gl.uniform1f(u.T, t);
        gl.uniform1f(u.Z, st.z);
        gl.uniform1f(u.I, st.i);
        gl.uniform2f(u.M, pose.yaw, pose.pitch);
        gl.uniform1f(u.yaw, -pose.yaw);
        gl.uniform1f(u.pit, pose.pitch);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (st.a > 0) {
        const { program, u } = field;
        gl.useProgram(program);
        gl.uniform2f(u.R, canvas.width, canvas.height);
        gl.uniform1f(u.T, t);
        gl.uniform1f(u.W, st.w);
        gl.uniform1f(u.A, st.a);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    },
    adapt(deltaMs) {
      if (warmup > 0) {
        warmup--;
        return;
      }
      if (deltaMs > SPIKE_MS) return;
      elapsed += deltaMs;
      if (++frames < WINDOW) return;
      const average = elapsed / frames;
      elapsed = frames = 0;
      if (average > SLOW_MS) density = Math.max(MIN_DENSITY, density * 0.85);
      else if (average < FAST_MS) density = Math.min(maxDensity(), density * 1.1);
    },
    dispose() {
      gl.deleteProgram(figure.program);
      gl.deleteProgram(field.program);
      gl.deleteBuffer(buffer);
    },
  };
}
