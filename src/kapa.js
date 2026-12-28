// Det som hamnar mellan kameran och bollen får ett runt titthål, så att bollen alltid syns
import * as THREE from 'three';
export const KUT = { b: { value: new THREE.Vector3(0, -99, 0) }, w: { value: 0 }, r: { value: .17 }, one: { value: 1 } };
export function kapa(m, leaf) {
  if (!m?.isMeshStandardMaterial || m.userData.kapad) return; m.userData.kapad = true; const old = m.onBeforeCompile, key = 'kapa' + (leaf ? 1 : 0) + m.customProgramCacheKey(); m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (s, r) => { old.call(m, s, r); s.uniforms.kutB = KUT.b; s.uniforms.kutW = leaf ? KUT.one : KUT.w; s.uniforms.kutR = KUT.r; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 kutB; uniform float kutW,kutR;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
  { vec3 kb=(viewMatrix*vec4(kutB,1.)).xyz,kp=-vViewPosition; float kl=length(kb),kt=dot(kp,kb)/(kl*kl),kn=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5);
  if(kutW>.01&&kt>0.&&kt<1.-.034/kl&&length(kp-kb*kt)/(kutR*kl*kt+.02)<kutW*(.82+.18*kn)) discard; ${leaf ? 'if(length(kp)<.7+.7*kn) discard;' : ''} }`); };
}
