export const AMBIENT_VERTEX_SHADER = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const AMBIENT_FRAGMENT_SHADER = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float lightField(vec2 point, vec2 center, float radius) {
    vec2 delta = point - center;
    return exp(-dot(delta, delta) / radius);
  }

  float grain(vec2 point) {
    return fract(sin(dot(point, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    float time = uTime * 0.055;
    vec2 pointer = uPointer * 0.035;

    float drift = sin(time) * 0.035;
    uv.x += sin(uv.y * 5.0 + time) * 0.008 + pointer.x;
    uv.y += cos(uv.x * 4.0 - time) * 0.008 + pointer.y;

    vec3 color = vec3(0.012, 0.016, 0.045);
    float cyan = lightField(uv, vec2(0.18 + drift, 0.28 + cos(time) * 0.06), 0.075);
    float blue = lightField(uv, vec2(0.78, 0.34 + sin(time * 0.8) * 0.08), 0.12);
    float violet = lightField(uv, vec2(0.56 + cos(time * 0.7) * 0.09, 0.78), 0.095);
    float magenta = lightField(uv, vec2(0.92 + sin(time * 0.5) * 0.04, 0.86), 0.055);

    color += vec3(0.02, 0.72, 0.86) * cyan * 0.72;
    color += vec3(0.12, 0.22, 0.95) * blue * 0.62;
    color += vec3(0.43, 0.12, 0.92) * violet * 0.58;
    color += vec3(0.92, 0.08, 0.52) * magenta * 0.42;

    float pane = smoothstep(0.0, 0.8, sin((uv.x + uv.y * 0.42) * 8.0 + time * 1.8));
    color += vec3(0.08, 0.16, 0.24) * pane * 0.035;

    float vignette = 1.0 - smoothstep(0.18, 1.05, distance(vUv, vec2(0.5)));
    color *= 0.72 + vignette * 0.28;
    color += (grain(vUv * 1400.0) - 0.5) * 0.012;

    gl_FragColor = vec4(color, 1.0);
  }
`;
