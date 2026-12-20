import { MeshPhysicalMaterial, type IUniform } from "three"

const vertexHead = `
  attribute vec3 iris;
  attribute float lens;
  attribute float startle;
  varying vec3 vEye;
  varying vec3 vIris;
  varying float vLens;
  varying float vStartle;
`

const fragmentHead = `
  uniform float uShine;
  uniform float uDilate;
  varying vec3 vEye;
  varying vec3 vIris;
  varying float vLens;
  varying float vStartle;

  float band(float r, float at, float width) {
    return smoothstep(width, width * 0.4, abs(r - at));
  }

  float reach(vec3 p) {
    float across = length(p.xy);
    return p.z > 0.0 ? across : 2.0 - across;
  }

  float disc(vec2 p, vec2 at, float radius, float soft) {
    return 1.0 - smoothstep(radius - soft, radius + soft, length(p - at));
  }

  vec3 toy(vec3 p, out float shine) {
    float r = reach(p);
    float soft = fwidth(r) * 1.2;
    float pupil = mix(0.4, 0.46, uDilate) * (1.0 - vStartle * 0.22);
    float hole = 1.0 - smoothstep(pupil - soft, pupil + soft, r);
    vec3 color = mix(vIris, vec3(0.96), smoothstep(0.62 - soft, 0.62 + soft, r));
    color = mix(color, vec3(0.011, 0.007, 0.03), hole);
    float sparkle = p.z > 0.0 ? max(disc(p.xy, vec2(-0.17, 0.19), 0.12, soft), disc(p.xy, vec2(0.16, -0.15), 0.05, soft)) : 0.0;
    sparkle *= 1.0 - uShine;
    shine = hole;
    return mix(color, vec3(1.0), sparkle);
  }

  vec3 glass(vec3 p, out float shine) {
    float r = reach(p);
    float a = atan(p.y, p.x);
    vec3 barrel = vec3(0.018) + 0.05 * step(0.5, fract(a * 22.0)) * step(0.82, r);
    barrel += 0.16 * (band(r, 0.76, 0.014) + band(r, 0.62, 0.01) + band(r, 0.5, 0.01));
    vec3 coat = mix(vec3(0.16, 0.05, 0.3), vec3(0.02, 0.2, 0.2), smoothstep(-0.4, 0.4, p.x + p.y));
    vec3 color = mix(coat * (0.5 + r), barrel, smoothstep(0.43, 0.45, r));
    color = mix(vec3(0.004), color, smoothstep(0.15, 0.17, r));
    shine = smoothstep(0.17, 0.13, r);
    return color;
  }
`

const colorChunk = `
  #include <color_fragment>
  float shineMask = 0.0;
  diffuseColor.rgb = vLens > 0.5 ? glass(vEye, shineMask) : toy(vEye, shineMask);
`

const glowChunk = `
  #include <emissivemap_fragment>
  float centre = 1.0 - length(vEye.xy) * 1.6;
  vec3 reflected = mix(vIris * 1.3, vec3(1.0, 0.98, 0.86), smoothstep(0.1, 0.95, centre));
  totalEmissiveRadiance += reflected * shineMask * uShine * 1.5;
`

export type EyeUniforms = { uShine: IUniform<number>; uDilate: IUniform<number> }

export function createEyeMaterial(uniforms: EyeUniforms) {
  const material = new MeshPhysicalMaterial({ roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.12 })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${vertexHead}`)
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvEye = normalize(position);\nvIris = iris;\nvLens = lens;\nvStartle = startle;"
      )
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${fragmentHead}`)
      .replace("#include <color_fragment>", colorChunk)
      .replace("#include <emissivemap_fragment>", glowChunk)
  }
  return material
}
