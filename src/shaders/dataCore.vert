uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vPosition = position;

  vec3 pos = position;
  float dist = length(pos);
  float noise = sin(pos.x * 3.0 + uTime) * cos(pos.y * 2.0 + uTime * 0.7) * sin(pos.z * 4.0 + uTime * 1.3);
  pos += normal * noise * 0.08;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
