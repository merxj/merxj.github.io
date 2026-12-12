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
    float time = uTime * 0.12;
    vec2 pointer = uPointer * 0.045;

    float driftX = sin(time * 0.7) * 0.105;
    float driftY = cos(time * 0.55) * 0.085;
    float wave = sin(uv.y * 6.0 + time) * 0.014;
    uv.x += wave + pointer.x;
    uv.y += cos(uv.x * 5.0 - time * 0.8) * 0.012 + pointer.y;

    vec3 color = vec3(0.008, 0.012, 0.032);

    // Keep the original ambient-orb composition while allowing each field to drift independently.
    float cyan = lightField(uv, vec2(0.30 + driftX, 0.75 + driftY), 0.115);
    float blue = lightField(uv, vec2(0.50 - driftY * 0.8, 0.55 + sin(time * 0.8) * 0.12), 0.145);
    float violet = lightField(uv, vec2(-0.02 + cos(time * 0.45) * 0.08, 0.40 + driftY), 0.19);
    float magenta = lightField(uv, vec2(0.70 + sin(time * 0.52) * 0.11, 0.85 - driftX * 0.35), 0.125);
    float cyanRim = lightField(uv, vec2(0.82 + cos(time * 0.4) * 0.1, 0.18 + sin(time * 0.62) * 0.09), 0.075);

    color += vec3(0.02, 0.72, 0.86) * cyan * 0.9;
    color += vec3(0.12, 0.22, 0.95) * blue * 0.78;
    color += vec3(0.43, 0.12, 0.92) * violet * 0.7;
    color += vec3(0.92, 0.08, 0.52) * magenta * 0.66;
    color += vec3(0.06, 0.68, 0.82) * cyanRim * 0.48;

    float refraction = sin((uv.x * 7.0 + uv.y * 4.0) + time * 1.35) * 0.5 + 0.5;
    float pane = smoothstep(0.18, 0.94, refraction);
    color += vec3(0.16, 0.3, 0.46) * pane * 0.055;

    float caustic = pow(max(0.0, sin((uv.x - uv.y) * 13.0 + time * 1.7)), 18.0);
    color += vec3(0.2, 0.55, 0.82) * caustic * 0.12;

    float vignette = 1.0 - smoothstep(0.18, 1.05, distance(vUv, vec2(0.5)));
    color *= 0.68 + vignette * 0.32;
    color += (grain(vUv * 1400.0) - 0.5) * 0.012;

    gl_FragColor = vec4(color, 1.0);
  }
`;
