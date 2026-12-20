import { AdditiveBlending, Mesh, PlaneGeometry, ShaderMaterial, type Color } from "three"

const vertexShader = `
  varying vec2 vPoint;
  void main() {
    vPoint = position.xy * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform vec3 uGlow;
  uniform float uPower;
  uniform float uMark;
  varying vec2 vPoint;
  float ray(vec2 p) {
    return 0.006 / (abs(p.y) + 0.006) * pow(max(0.0, 1.0 - abs(p.x)), 3.0);
  }
  void main() {
    float d = length(vPoint);
    float core = 0.006 / (d * d + 0.006);
    float halo = pow(max(0.0, 1.0 - d), 3.0);
    float star = ray(vPoint) + ray(vPoint.yx);
    float line = fwidth(d) * 2.4;
    float mark = smoothstep(line, line * 0.4, abs(d - 0.62)) * uMark;
    vec3 color = (vec3(core + star) + uGlow * halo * 0.7) * uPower * smoothstep(1.0, 0.7, d);
    gl_FragColor = vec4(color + uGlow * mark, 1.0);
    #include <colorspace_fragment>
  }
`

export function createGlint(glow: Color) {
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    uniforms: { uGlow: { value: glow }, uPower: { value: 0 }, uMark: { value: 0 } },
  })
  return new Mesh(new PlaneGeometry(1, 1), material)
}
