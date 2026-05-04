uniform float uTime;
uniform vec3 uColor;
uniform vec3 uEmissive;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vec3 viewDir = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - dot(vNormal, viewDir), 3.0);

  vec3 col = mix(uColor, uEmissive, fresnel);

  // Pulse
  float pulse = 0.5 + 0.5 * sin(uTime * 2.0 + length(vPosition) * 3.0);
  col += uEmissive * pulse * 0.3;

  // Grid pattern
  vec2 grid = abs(fract(vUv * 8.0 - 0.5) - 0.5) / fwidth(vUv * 8.0);
  float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);
  col += uEmissive * gridLine * 0.15;

  gl_FragColor = vec4(col, 0.9 + fresnel * 0.1);
}
