import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
export const mob = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 560;
export const man = new THREE.LoadingManager();
const L = new THREE.TextureLoader(man), memo = {};
export const tex = (n, srgb = true, rx = 1, ry = rx) => memo[n + srgb + rx + '_' + ry] ||= (() => { const t = L.load('assets/' + n + '.webp'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; })();
export const glb = n => new Promise((ok, no) => new GLTFLoader(man).load('assets/' + n + '.glb', g => { g.scene.updateMatrixWorld(true); ok(g.scene); }, undefined, no));
export const std = o => new THREE.MeshStandardMaterial({ roughness: .8, ...o });
export const rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; return o; };
// lager med kub-UV i meter så att texturer får rätt skala på alla ytor
export function boxUV(g, s = 1) { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i += 3) { const nx = Math.abs(n.getX(i) + n.getX(i + 1) + n.getX(i + 2)), ny = Math.abs(n.getY(i) + n.getY(i + 1) + n.getY(i + 2)), nz = Math.abs(n.getZ(i) + n.getZ(i + 1) + n.getZ(i + 2)); for (let k = i; k < i + 3; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); const [a, b] = ny > nx && ny > nz ? [x, z] : nx > nz ? [z, y] : [x, y]; u[k * 2] = a / s; u[k * 2 + 1] = b / s; } } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return g; }
export function canvasTex(w, h, f, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
export const M = {};
export function materials() {
  const nm = (n, r, s = 1, ry = r) => ({ normalMap: tex(n + '_n', false, r, ry), normalScale: new THREE.Vector2(s, s) });
  M.wood = std({ map: tex('tra'), ...nm('tra', 1, 1.4), color: new THREE.Color(1.75, 2.45, 2.9), roughness: .62 });
  M.woodDark = std({ map: tex('tra'), ...nm('tra', 1, 1.4), color: new THREE.Color(.95, 1.15, 1.2), roughness: .7 });
  M.stone = std({ map: tex('sten'), ...nm('sten', 1, 1.3), roughness: .92, color: new THREE.Color(1.15, 1.12, 1.05) });
  M.red = std({ map: tex('panel'), ...nm('panel', 1, 1), color: 0xa8321f, roughness: .9 });
  M.white = std({ map: tex('panel'), ...nm('panel', 1, .5), color: 0xf4f0e6, roughness: .7 });
  M.paint = std({ color: 0xf3efe4, roughness: .55 });
  M.roof = std({ map: tex('tak'), ...nm('tak', 1, 1.2), roughness: .8 });
  M.steel = std({ color: 0xcfd4d8, metalness: 1, roughness: .24 });
  M.dark = std({ color: 0x0b0a09, roughness: 1 });
  M.sail = std({ color: 0xf2ead6, roughness: .95, side: THREE.DoubleSide });
  M.gravel = std({ map: tex('grus'), ...nm('grus', 1, 1.2), roughness: .95, color: new THREE.Color(1.6, 1.5, 1.35) });
  for (const k of ['kaktus', 'blomma']) delete M[k];
  M.granit = std({ map: tex('granit'), ...nm('granit', 1, 1), roughness: .9 }); M.sten1 = M.granit; M.gummi = std({ color: 0x17181a, roughness: .7 }); M.guld = std({ color: 0xe0a93a, metalness: 1, roughness: .28 });
  M.sand = std({ map: tex('sten'), ...nm('sten', 1, 1.2), color: new THREE.Color(1.75, 1.35, .82), roughness: .95 }); M.saloon = std({ map: tex('panel'), ...nm('panel', 1), color: 0xa8683c, roughness: .9 }); M.dorr = std({ map: tex('panel'), ...nm('panel', 1), color: 0x2d6a80, roughness: .6 }); M.lera = std({ color: 0xb0603a, roughness: .85 });
  M.plat = std({ map: tex('plat'), ...nm('plat', 1, .8), metalness: .55, roughness: .48 }); M.losSand = std({ map: tex('sand'), ...nm('sand', 1, 1.2), roughness: 1, color: new THREE.Color(1.15, 1.05, .9) }); M.sten3 = std({ map: tex('klippa'), ...nm('klippa', 1), roughness: .95 }); M.sten4 = std({ map: tex('mane'), ...nm('mane', 1), roughness: 1 });
  M.is = new THREE.MeshPhysicalMaterial({ map: tex('is'), normalMap: tex('is_n', false), roughness: .12, clearcoat: 1, clearcoatRoughness: .05, color: new THREE.Color(1.1, 1.1, 1.12) }); M.plank = std({ map: tex('plank'), ...nm('plank', 1, 1), roughness: .85 });
  M.enamelRed = new THREE.MeshPhysicalMaterial({ color: 0xb3201a, roughness: .32, clearcoat: .8, clearcoatRoughness: .15 });
}
