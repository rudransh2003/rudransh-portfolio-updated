// GLSL for the voice orb. One fragment shader:
//   - a swirling plasma sphere whose edge ripples with the "voice" level
//   - faint rings radiating outward while it listens
// The orb is drawn at uCenter with uUnit pixels per unit, so the same shader
// draws it full size behind the hero, anywhere along its glide into the
// corner, and inside the small corner canvas.
// Colours match the @theme tokens in index.css (brand indigo, glow cyan).

export const VERTEX = /* glsl */ `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

export const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform float uTime;
uniform float uLevel;   // 0..1 voice loudness
uniform vec2 uCenter;   // orb centre, in canvas pixels (y up)
uniform float uUnit;    // pixels per orb unit (the orb's radius is ~0.21 units)
out vec4 outColor;

const vec3 INDIGO = vec3(0.373, 0.376, 0.980);
const vec3 CYAN   = vec3(0.133, 0.827, 0.933);
const vec3 VIOLET = vec3(0.690, 0.450, 0.980);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main() {
  float t = uTime;
  vec2 q = (gl_FragCoord.xy - uCenter) / uUnit;
  float d = length(q);

  // Beyond this the glow and rings are below 1% and invisible: skip the noise.
  // Most of the screen once the orb is small.
  if (d > 0.9) { outColor = vec4(0.0); return; }

  float ang = atan(q.y, q.x);
  vec2 dir = vec2(cos(ang), sin(ang)); // sample noise on the circle: no seam at ±PI

  // voice-reactive outline: soft blob, never spiky
  float wobble = (fbm(dir * 1.4 + vec2(t * 0.35, -t * 0.28)) - 0.5) * (0.05 + uLevel * 0.07)
               + sin(ang * 4.0 + t * 2.4) * 0.003 * (1.0 + uLevel * 2.0);
  float R = 0.21 + uLevel * 0.02 + wobble;
  float edge = d - R;

  // plasma interior
  vec2 sp = q * 3.4;
  vec2 warp = vec2(fbm(sp + t * 0.18), fbm(sp - t * 0.14 + 3.7));
  float sw = fbm(sp + warp * 1.7 + t * 0.06);
  vec3 inner = mix(INDIGO * 0.6, CYAN, smoothstep(0.3, 0.78, sw));
  inner = mix(inner, VIOLET, smoothstep(0.55, 0.9, fbm(sp * 1.3 - t * 0.1)) * 0.45);
  inner *= 0.75 + 0.6 * smoothstep(R, 0.0, d) * (0.7 + uLevel * 0.5);
  inner += CYAN * smoothstep(-0.06, 0.0, edge) * (0.6 + uLevel * 0.8);   // bright rim

  // the outline's soft edge: as before at full size, never under ~1.5 px when small
  float aa = max(0.004, 1.5 / uUnit);
  float inside = 1.0 - smoothstep(-aa, aa, edge);
  float outside = max(edge, 0.0);
  float glow = exp(-outside * 12.0) * (0.30 + uLevel * 0.55);
  float rings = step(0.0, edge) * (0.5 + 0.5 * sin(edge * 70.0 - t * 3.5))
              * exp(-outside * 7.0) * (0.06 + uLevel * 0.22);

  vec3 col = mix(mix(INDIGO, CYAN, 0.3), inner, inside);
  float alpha = max(clamp(glow + rings, 0.0, 1.0), inside);
  outColor = vec4(col * alpha, alpha);
}`
