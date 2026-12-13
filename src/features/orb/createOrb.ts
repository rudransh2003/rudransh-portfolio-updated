// Minimal WebGL2 setup for the orb shader: one program, one full-screen triangle.
import { FRAGMENT, VERTEX } from './orbShader'

export interface OrbFrame {
  time: number
  level: number
  /** Orb centre in canvas pixels, y up (WebGL's convention). */
  centerX: number
  centerY: number
  /** Canvas pixels per orb unit; the orb's radius is about 0.21 units. */
  unit: number
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader compile failed')
  }
  return shader
}

/** Returns null when WebGL2 is unavailable, so the caller can show a fallback. */
export function createOrb(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null

  const program = gl.createProgram()!
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'program link failed')
  }
  gl.useProgram(program)

  const u = (name: string) => gl.getUniformLocation(program, name)
  const loc = {
    time: u('uTime'),
    level: u('uLevel'),
    center: u('uCenter'),
    unit: u('uUnit'),
  }

  return {
    resize(width: number, height: number) {
      if (canvas.width === width && canvas.height === height) return
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    },
    render(f: OrbFrame) {
      gl.uniform1f(loc.time, f.time)
      gl.uniform1f(loc.level, f.level)
      gl.uniform2f(loc.center, f.centerX, f.centerY)
      gl.uniform1f(loc.unit, f.unit)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    // Don't lose the context here: React (StrictMode / HMR) remounts on the same
    // canvas, and a lost context can't compile shaders again.
    destroy() {
      gl.deleteProgram(program)
    },
  }
}
