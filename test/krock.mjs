import assert from 'assert'; import { clash, R } from '../src/physics.js';
const B = (x, z, vx = 0, vz = 0) => ({ x, y: R, z, vx, vy: 0, vz });
let a = B(0, 0, 0, 3), b = B(0, R * 1.98), f = clash(a, b, 1); assert(Math.abs(a.vz) < 1e-9 && Math.abs(f.z - 3) < 1e-9); // rakt på: hela farten går över
a = B(0, 0, 0, 3); b = B(R * 1.4, R * 1.4); f = clash(a, b, 1); assert(Math.abs(a.vx + f.x) < 1e-9 && Math.abs(a.vz + f.z - 3) < 1e-9); assert(Math.abs(a.vx ** 2 + a.vz ** 2 + f.x ** 2 + f.z ** 2 - 9) < 1e-9); // snett: rörelsemängd och energi bevaras
assert.equal(clash(B(0, 0, 0, -1), B(0, R)), null); assert(Math.hypot(a.x - b.x, a.z - b.z) >= R * 2); console.log('krockarna stämmer');
